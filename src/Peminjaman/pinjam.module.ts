import { Module } from '@nestjs/common';
import { PinjamController } from './pinjam.controller';
import { PinjamService } from './pinjam.service';
import { PrismaModule } from '../prisma/prisma.module';

@Module({
  imports: [PrismaModule],
  controllers: [PinjamController],
  providers: [PinjamService],
})
export class PinjamModule {}
