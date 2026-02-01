// import { Injectable } from '@nestjs/common';

// @Injectable()
// export class BooksService {

//     getInfo(): object {
//         return {
//             message: 'Library API v1',
//             feature: 'books',
//         };
//     }

//     healthCheck(): object {
//         return {
//             status: 'ok',
//             service: 'books',
//         };
//     }

// }

import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
@Injectable()
export class BooksService {
    constructor(private prisma: PrismaService) { }
    async create(dto: CreateBookDto) {
  return this.prisma.book.create({
    data: {
      title: dto.title,
      author: dto.author,
      year: dto.year,
    },
  });
}
    async findAll() {
        return this.prisma.book.findMany({ orderBy: { id: 'asc' } });
    }
    async findOne(id: number) {
        const book = await this.prisma.book.findUnique({ where: { id } });
        if (!book) throw new NotFoundException('Book not found');
        return book;
    }
    async update(id: number, dto: UpdateBookDto) {
        await this.findOne(id);
        return this.prisma.book.update({
            where: { id },
            data: dto,
        });
    }
    async remove(id: number) {
        await this.findOne(id);
        await this.prisma.book.delete({ where: { id } });
        return { message: `Book with id ${id} deleted` };
    }
}

