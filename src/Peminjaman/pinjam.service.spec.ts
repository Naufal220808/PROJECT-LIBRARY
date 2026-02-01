import { Test, TestingModule } from '@nestjs/testing';
import { PinjamService } from './pinjam.service';
import { PrismaService } from '../prisma/prisma.service';

describe('PinjamService', () => {
  let service: PinjamService;

  const mockPrisma = {
    pinjam: {
      create: jest.fn(),
      findMany: jest.fn(),
      findUnique: jest.fn(),
    },
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PinjamService,
        {
          provide: PrismaService,
          useValue: mockPrisma,
        },
      ],
    }).compile();

    service = module.get<PinjamService>(PinjamService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
