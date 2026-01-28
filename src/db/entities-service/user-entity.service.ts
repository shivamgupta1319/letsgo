import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';
import { BaseService } from '../../base/base.service';

@Injectable()
export class UserEntityService extends BaseService<UserEntity> {
    constructor(
        @InjectRepository(UserEntity)
        private readonly userRepository: Repository<UserEntity>,
    ) {
        super(userRepository);
    }

    findByPhone(phone: string): Promise<UserEntity | null> {
        return this.userRepository.findOne({ where: { phone } });
    }


}
