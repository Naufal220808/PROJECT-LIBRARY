import { Controller, Post, Body, Get, Param, ParseIntPipe } from '@nestjs/common';
import { PinjamService } from './pinjam.service';
import { CreatePinjamDto } from './dto/create-pinjam.dto';
import { ReturnPinjamDto } from './dto/return-pinjam.dto';

@Controller('pinjam')
export class PinjamController {
  constructor(private readonly pinjamService: PinjamService) {}

  @Post()
  create(@Body() dto: CreatePinjamDto) {
    return this.pinjamService.create(dto);
  }

  @Get()
  findAll() {
    return this.pinjamService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.pinjamService.findOne(id);
  }
   @Post(':id/return')
  returnPinjam(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReturnPinjamDto,
  ) {
    return this.pinjamService.returnPinjam(id, dto);
  }
}
  



