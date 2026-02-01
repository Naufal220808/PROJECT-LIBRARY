import { IsArray, IsDateString, IsInt, ArrayNotEmpty } from 'class-validator';

export class CreatePinjamDto {
  @IsInt()
  memberId: number;

  @IsDateString()
  dueDate: string;

  @IsArray()
  @ArrayNotEmpty()
  bookIds: number[];
}
