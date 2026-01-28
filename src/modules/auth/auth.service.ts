import { Injectable, ConflictException, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserEntityService } from '../../db/entities-service/user-entity.service';
import { SignUpDto, LoginDto } from './dto/auth.dto';

@Injectable()
export class AuthService {
    constructor(
        private userService: UserEntityService,
        private jwtService: JwtService,
    ) { }

    async signUp(dto: SignUpDto) {
        const existingUser = await this.userService.findByPhone(dto.phone);
        if (existingUser) {
            throw new ConflictException('User with this phone already exists');
        }
        const user = await this.userService.create(dto);
        const payload = { sub: user.id, phone: user.phone };
        return {
            access_token: this.jwtService.sign(payload),
            user,
        };
    }

    async login(dto: LoginDto) {
        const user = await this.userService.findByPhone(dto.phone);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        if (user.pin !== dto.pin) {
            // For now simple string comparison. In real world, should use bcrypt.
            // Requirement says "dont want much security", so plaintext PIN is fine for MVP as per user request? 
            // "enter phone number and any 4 digit pin".
            throw new UnauthorizedException('Invalid PIN');
        }
        const payload = { sub: user.id, phone: user.phone };
        return {
            access_token: this.jwtService.sign(payload),
            user,
        };
    }
}
