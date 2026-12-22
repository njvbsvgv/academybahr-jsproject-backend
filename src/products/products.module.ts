import { Module } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { ProductsController } from './products.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from '../entitys/product.entity.js';
import { StorageModule } from '../storage/storage.module.js';
import { TypesModule } from '../types/types.module.js';
import { TokenModule } from '../token/token.module.js';

@Module({
  imports: [StorageModule, TypesModule, TypeOrmModule.forFeature([ProductEntity])], 
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService]
})
export class ProductsModule {}
