import { Injectable } from '@nestjs/common';
import { UserEntityService } from '../../db/entities-service/user-entity.service';
import { UpdateProfileDto } from './dto/user.dto';

@Injectable()
export class UserService {
    constructor(
        private userEntityService: UserEntityService,
    ) { }

    async getProfile(userId: string) {
        return this.userEntityService.findOne({ where: { id: userId } });
    }

    async updateProfile(userId: string, dto: UpdateProfileDto) {
        return this.userEntityService.update(userId, dto);
    }
}
