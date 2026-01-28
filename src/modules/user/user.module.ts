import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { UserEntity } from '../../db/entities/user.entity';
import { UserEntityService } from '../../db/entities-service/user-entity.service';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  controllers: [UserController],
  providers: [UserService, UserEntityService],
  exports: [UserService, UserEntityService],
})
export class UserModule { }
