import { Injectable } from '@nestjs/common';

import { DatabaseService } from '../database/database.service';
import * as schema from '../database/schema';

import { eq } from 'drizzle-orm';

@Injectable()
export class UsersService {
  constructor(private readonly databaseService: DatabaseService) {}

  async findAll() {
    return await this.databaseService.db.select().from(schema.users);
  }

  async findOne(id: string) {
    const user = await this.databaseService.db
      .select()
      .from(schema.users)
      .where(eq(schema.users.id, id));

    return user;
  }

  async create(createUserDto: any) {
    return await this.databaseService.db.insert(schema.users).values({
      email: createUserDto.email,
      password: createUserDto.password,
      name: createUserDto.name,
      role: createUserDto.role,
    });
  }
}