import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('welcome')
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('tambah')
  getSum(): number {
    return this.appService.tambah(10, 5);
  }
}
