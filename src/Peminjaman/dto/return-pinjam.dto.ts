import { IsOptional, IsString, MaxLength } from 'class-validator';

export class ReturnPinjamDto {
  @IsOptional()
  @IsString()
  @MaxLength(255)
  note?: string;
}
