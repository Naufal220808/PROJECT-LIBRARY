import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { RegisterDto } from './dto/register.dto';
import { UserRole } from '@prisma/client';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) { }

    // =======================
    // LOGIN
    // =======================
    async login(username: string, password: string) {
        const user = await this.prisma.user.findUnique({
            where: { username },
            include: { member: true },
        });

        if (!user) {
            throw new UnauthorizedException('Username tidak ditemukan');
        }

        const passwordValid = await bcrypt.compare(password, user.password);
        if (!passwordValid) {
            throw new UnauthorizedException('Password salah');
        }

        const payload = {
            sub: user.id,
            username: user.username,
            role: user.role,
            memberId: user.memberId,
        };

        return {
            message: 'Login berhasil',
            access_token: this.jwtService.sign(payload),
        };
    }

    // =======================
    // REGISTER
    // =======================
    async register(dto: RegisterDto) {
        // cek apakah username sudah ada
        const existingUser = await this.prisma.user.findUnique({
            where: { username: dto.username },
        });
        if (existingUser) {
            throw new BadRequestException('Username sudah digunakan');
        }

        // hash password
        const hashedPassword = await bcrypt.hash(dto.password, 10);

        // buat user baru
        const user = await this.prisma.user.create({
            data: {
                username: dto.username,
                password: hashedPassword,
                role: dto.role || UserRole.MEMBER,
                memberId: dto.memberId || null, // opsional
            },
            select: {
                id: true,
                username: true,
                role: true,
                memberId: true,
            },
        });

        return {
            message: 'Registrasi berhasil',
            user,
        };
    }
}
