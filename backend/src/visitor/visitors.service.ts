import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { visitors } from '../database/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class VisitorsService {
  constructor(private db: DatabaseService) {}

  async findAll() {
    return this.db.db.select().from(visitors);
  }

  async findActive() {
    return this.db.db.select().from(visitors).where(eq(visitors.isActive, true));
  }

  async findOne(id: string) {
    const [visitor] = await this.db.db
      .select().from(visitors).where(eq(visitors.id, id));
    if (!visitor) throw new NotFoundException('Visitor not found');
    return visitor;
  }

  async create(data: any) {
    const [visitor] = await this.db.db
      .insert(visitors).values(data).returning();
    return visitor;
  }

  async update(id: string, data: any) {
    const [visitor] = await this.db.db
      .update(visitors)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(visitors.id, id))
      .returning();
    return visitor;
  }

  async remove(id: string) {
    await this.db.db.delete(visitors).where(eq(visitors.id, id));
    return { message: 'Visitor deleted successfully' };
  }

  async checkOut(id: string) {
    const [visitor] = await this.db.db
      .update(visitors)
      .set({ isActive: false, checkOutTime: new Date() })
      .where(eq(visitors.id, id))
      .returning();
    return visitor;
  }
}