import { IsEmail, IsIn, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export type UserRole =
  | 'super_admin'
  | 'branch_admin'
  | 'principal'
  | 'hod'
  | 'warden'
  | 'security_head'
  | 'watchman'
  | 'receptionist'
  | 'student';

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @IsIn([
    'super_admin',
    'branch_admin',
    'principal',
    'hod',
    'warden',
    'security_head',
    'watchman',
    'receptionist',
    'student',
  ])
  role: UserRole;

  @IsString()
  @IsOptional()
  phone?: string;

  @IsString()
  @IsOptional()
  department?: string;
}
