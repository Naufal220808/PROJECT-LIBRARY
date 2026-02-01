import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePinjamDto } from './dto/create-pinjam.dto';
import { ReturnPinjamDto } from './dto/return-pinjam.dto';
import { PinjamStatus, PinjamItemStatus } from '@prisma/client';


@Injectable()
export class PinjamService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePinjamDto) {
    return this.prisma.pinjam.create({
      data: {
        memberId: dto.memberId,
        dueDate: new Date(dto.dueDate),
        details: {
          create: dto.bookIds.map((bookId) => ({
            bookId,
          })),
        },
      },
    });
  }

  async findAll() {
    return this.prisma.pinjam.findMany({
      include: {
        member: true,
        details: {
          include: { book: true },
        },
      },
    });
  }

  async findOne(id: number) {
    const pinjam = await this.prisma.pinjam.findUnique({
      where: { id },
      include: {
        member: true,
        details: {
          include: { book: true },
        },
      },
    });

    if (!pinjam) {
      throw new NotFoundException('Data peminjaman tidak ditemukan');
    }

    return pinjam;
  }


  async returnPinjam(id: number, dto: ReturnPinjamDto) {
  const pinjam = await this.prisma.pinjam.findUnique({
    where: { id },
  });

  if (!pinjam) {
    throw new NotFoundException('Peminjaman tidak ditemukan');
  }

  if (pinjam.status === PinjamStatus.SELESAI) {
    throw new BadRequestException('Peminjaman sudah dikembalikan');
  }

  // 1️⃣ Update SEMUA buku jadi DIKEMBALIKAN
  await this.prisma.pinjamDetail.updateMany({
    where: { pinjamId: id },
    data: {
      status: PinjamItemStatus.DIKEMBALIKAN,
    },
  });

  // 2️⃣ Update header peminjaman + simpan return
  return this.prisma.pinjam.update({
    where: { id },
    data: {
      status: PinjamStatus.SELESAI,
      returns: {
        create: {
          note: dto.note,
        },
      },
    },
  });
}
}
