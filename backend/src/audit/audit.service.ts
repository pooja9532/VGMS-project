import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { auditLogs } from '../database/schema';
import { desc } from 'drizzle-orm';

@Injectable()
export class AuditService {
  constructor(private db: DatabaseService) {}

  async getAll() {
    return this.db.db.select().from(auditLogs)
      .orderBy(desc(auditLogs.createdAt));
  }

  async log(userId: string, action: string, entity: string, entityId?: string, metadata?: any, ipAddress?: string) {
    await this.db.db.insert(auditLogs).values({
      userId,
      action,
      entity,
      entityId,
      metadata: metadata ? JSON.stringify(metadata) : null,
      ipAddress,
    });
  }
}