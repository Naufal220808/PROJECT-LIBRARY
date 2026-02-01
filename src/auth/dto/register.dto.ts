import { IsString, IsOptional, IsEnum, IsInt } from 'class-validator';
import { UserRole } from '@prisma/client';

export class RegisterDto {
  @IsString()
  username: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsEnum(UserRole)
  role?: UserRole; // ADMIN | PETUGAS | MEMBER

  @IsOptional()
  @IsInt()
  memberId?: number;
}
