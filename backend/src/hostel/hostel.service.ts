import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { hostelRequests } from '../database/schema';
import { eq } from 'drizzle-orm';

@Injectable()
export class HostelService {
  constructor(private db: DatabaseService) {}

  async findAll() {
    return this.db.db.select().from(hostelRequests);
  }

  async findOne(id: string) {
    const [req] = await this.db.db.select().from(hostelRequests).where(eq(hostelRequests.id, id));
    if (!req) throw new NotFoundException('Request not found');
    return req;
  }

  async create(data: any) {
    const [req] = await this.db.db.insert(hostelRequests).values(data).returning();
    return req;
  }

  async wardenApprove(id: string, wardenId: string, status: 'approved' | 'rejected') {
    const [req] = await this.db.db.update(hostelRequests)
      .set({ wardenApproval: status, wardenId })
      .where(eq(hostelRequests.id, id)).returning();
    return req;
  }

  async hodApprove(id: string, hodId: string, status: 'approved' | 'rejected') {
    const [req] = await this.db.db.update(hostelRequests)
      .set({ hodApproval: status, hodId })
      .where(eq(hostelRequests.id, id)).returning();
    return req;
  }

  async principalApprove(id: string, principalId: string, status: 'approved' | 'rejected') {
    const [req] = await this.db.db.update(hostelRequests)
      .set({ principalApproval: status, principalId })
      .where(eq(hostelRequests.id, id)).returning();
    return req;
  }
}