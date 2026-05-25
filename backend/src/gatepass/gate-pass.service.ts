import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { gatePasses, scanLogs } from '../database/schema';
import { eq } from 'drizzle-orm';
import * as crypto from 'crypto';
import * as QRCode from 'qrcode';

@Injectable()
export class GatePassService {
  constructor(private db: DatabaseService) {}

  private readonly key = Buffer.from(process.env.QR_SECRET_KEY!, 'hex');

  // Encrypt data using AES-256-CBC
  private encrypt(payload: object): string {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv('aes-256-cbc', this.key, iv);
    const data = JSON.stringify(payload);
    const encrypted = Buffer.concat([cipher.update(data, 'utf8'), cipher.final()]);
    return iv.toString('hex') + ':' + encrypted.toString('hex');
  }

  // Decrypt AES-256-CBC data
  private decrypt(token: string): any {
    const [ivHex, encHex] = token.split(':');
    const iv = Buffer.from(ivHex, 'hex');
    const decipher = crypto.createDecipheriv('aes-256-cbc', this.key, iv);
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(encHex, 'hex')),
      decipher.final(),
    ]);
    return JSON.parse(decrypted.toString('utf8'));
  }

  async findAll() {
    return this.db.db.select().from(gatePasses);
  }

  async findOne(id: string) {
    const [pass] = await this.db.db
      .select().from(gatePasses).where(eq(gatePasses.id, id));
    if (!pass) throw new NotFoundException('Gate pass not found');
    return pass;
  }

  async create(data: any) {
    // Set expiry to 24 hours from now
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const [pass] = await this.db.db
      .insert(gatePasses)
      .values({ ...data, qrExpiresAt: expiresAt })
      .returning();

    // Generate encrypted QR code
    const payload = { gatePassId: pass.id, expiresAt: expiresAt.toISOString() };
    const encrypted = this.encrypt(payload);
    const qrDataUrl = await QRCode.toDataURL(encrypted);

    // Save QR code to database
    const [updated] = await this.db.db
      .update(gatePasses)
      .set({ qrCode: qrDataUrl })
      .where(eq(gatePasses.id, pass.id))
      .returning();

    return updated;
  }

  async approve(id: string, approvedById: string) {
    const [pass] = await this.db.db
      .update(gatePasses)
      .set({ status: 'approved', approvedById })
      .where(eq(gatePasses.id, id))
      .returning();
    return pass;
  }

  async reject(id: string, remarks: string) {
    const [pass] = await this.db.db
      .update(gatePasses)
      .set({ status: 'rejected', remarks })
      .where(eq(gatePasses.id, id))
      .returning();
    return pass;
  }

  async scan(token: string, scannedById: string, entryType: 'entry' | 'exit') {
    try {
      const payload = this.decrypt(token);

      // Check expiry
      if (new Date(payload.expiresAt) < new Date()) {
        await this.db.db.insert(scanLogs).values({
          gatePassId: payload.gatePassId,
          scannedById,
          entryType,
          isValid: false,
          failReason: 'QR code expired',
        });
        return { valid: false, reason: 'QR code expired' };
      }

      // Mark as used
      await this.db.db
        .update(gatePasses)
        .set({ status: 'used' })
        .where(eq(gatePasses.id, payload.gatePassId));

      await this.db.db.insert(scanLogs).values({
        gatePassId: payload.gatePassId,
        scannedById,
        entryType,
        isValid: true,
      });

      return { valid: true, gatePassId: payload.gatePassId };
    } catch {
      return { valid: false, reason: 'Invalid QR code' };
    }
  }
}