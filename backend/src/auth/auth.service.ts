import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from '../database/database.service';
import { users } from '../database/schema';
import { eq } from 'drizzle-orm';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private db: DatabaseService,
    private jwt: JwtService,
  ) {}

  async login(email: string, password: string) {
    // Find user by email
    const [user] = await this.db.db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (!user) throw new UnauthorizedException('Invalid email or password');

    // Check if account is locked
    if (user.lockedUntil && new Date(user.lockedUntil) > new Date()) {
      throw new UnauthorizedException('Account locked. Try again later.');
    }

    // Verify password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      // Increment failed attempts
      const attempts = (user.failedLoginAttempts || 0) + 1;
      const lockData: any = { failedLoginAttempts: attempts };

      // Lock account after 5 failed attempts for 15 minutes
      if (attempts >= 5) {
        lockData.lockedUntil = new Date(Date.now() + 15 * 60 * 1000);
      }

      await this.db.db
        .update(users)
        .set(lockData)
        .where(eq(users.id, user.id));

      throw new UnauthorizedException('Invalid email or password');
    }

    // Reset failed attempts on success
    await this.db.db
      .update(users)
      .set({ failedLoginAttempts: 0, lockedUntil: null })
      .where(eq(users.id, user.id));

    // Generate JWT token
    const token = this.jwt.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
      name: user.name,
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }

  async register(data: RegisterDto) {
    // Check if email already exists
    const [existing] = await this.db.db
      .select()
      .from(users)
      .where(eq(users.email, data.email));

    if (existing) throw new BadRequestException('Email already registered');

    // Hash password
    const hashedPassword = await bcrypt.hash(data.password, 12);

    const insertUser = {
      name: data.name,
      email: data.email,
      password: hashedPassword,
      role: data.role,
      phone: data.phone,
      department: data.department,
    };

    const [newUser] = await this.db.db
      .insert(users)
      .values(insertUser)
      .returning();

    return {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    };
  }
}