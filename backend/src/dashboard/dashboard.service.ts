import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { visitors, gatePasses, users, hostelRequests } from '../database/schema';
import { eq, count } from 'drizzle-orm';

@Injectable()
export class DashboardService {
  constructor(private db: DatabaseService) {}

  async getStats() {
    const [totalVisitors] = await this.db.db.select({ count: count() }).from(visitors);
    const [activeVisitors] = await this.db.db.select({ count: count() }).from(visitors).where(eq(visitors.isActive, true));
    const [totalPasses] = await this.db.db.select({ count: count() }).from(gatePasses);
    const [pendingPasses] = await this.db.db.select({ count: count() }).from(gatePasses).where(eq(gatePasses.status, 'pending'));
    const [totalUsers] = await this.db.db.select({ count: count() }).from(users);
    const [pendingHostel] = await this.db.db.select({ count: count() }).from(hostelRequests).where(eq(hostelRequests.wardenApproval, 'pending'));

    return {
      totalVisitors: totalVisitors.count,
      activeVisitors: activeVisitors.count,
      totalGatePasses: totalPasses.count,
      pendingGatePasses: pendingPasses.count,
      totalUsers: totalUsers.count,
      pendingHostelRequests: pendingHostel.count,
    };
  }
}