import { Module } from '@nestjs/common';
import { TypesService } from './types.service.js';
import { TypesController } from './types.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeEntity } from '../entitys/type.entity.js';
import { StorageModule } from '../storage/storage.module.js';

@Module({
  imports: [StorageModule, TypeOrmModule.forFeature([TypeEntity])],
  controllers: [TypesController],
  providers: [TypesService],
  exports: [TypesService]
})
export class TypesModule {}
