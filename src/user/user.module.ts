import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '../entitys/user.entity.js';
import { UserController } from './user.controller.js';
import { UserService } from './user.service.js';
import { HashPasswordService } from '../helper/hash/hashPassword.js';
import { StorageModule } from '../storage/storage.module.js';

@Module({
  imports: [StorageModule, TypeOrmModule.forFeature([UserEntity])],
  controllers: [UserController],
  providers: [UserService, HashPasswordService],
  exports: [UserService]
})
export class UserModule {}
