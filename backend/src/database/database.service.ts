import { Injectable } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/neon-http';
import { neon } from '@neondatabase/serverless';
import * as schema from './schema';

@Injectable()
export class DatabaseService {
  public db: ReturnType<typeof drizzle>;

  constructor() {
    // Connect to Neon PostgreSQL using DATABASE_URL from .env
    const sql = neon(process.env.DATABASE_URL!);
    this.db = drizzle(sql, { schema });
  }
}