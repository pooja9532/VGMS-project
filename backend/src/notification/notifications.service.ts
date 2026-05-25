import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { notifications } from '../database/schema';
import { eq, and, desc } from 'drizzle-orm';

@Injectable()
export class NotificationsService {
  constructor(private db: DatabaseService) {}

  async getAll(userId: string) {
    return this.db.db.select().from(notifications)
      .where(eq(notifications.userId, userId))
      .orderBy(desc(notifications.createdAt));
  }

  async getUnread(userId: string) {
    return this.db.db.select().from(notifications)
      .where(and(eq(notifications.userId, userId), eq(notifications.isRead, false)))
      .orderBy(desc(notifications.createdAt));
  }

  async create(userId: string, title: string, message: string, type: string) {
    const [notification] = await this.db.db
      .insert(notifications)
      .values({ userId, title, message, type })
      .returning();
    return notification;
  }

  async markAllRead(userId: string) {
    await this.db.db.update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.userId, userId));
    return { message: 'All notifications marked as read' };
  }

  async markOneRead(id: string) {
    await this.db.db.update(notifications)
      .set({ isRead: true })
      .where(eq(notifications.id, id));
    return { message: 'Notification marked as read' };
  }
}