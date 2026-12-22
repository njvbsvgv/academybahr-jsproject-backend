import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from '../entitys/user.entity.js';
import { ProductEntity } from '../entitys/product.entity.js';
import { CustomerEntity } from '../entitys/customer.entity.js';
import { TypeEntity } from '../entitys/type.entity.js';
import { CartEntity } from '../entitys/cart.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      ProductEntity,
      TypeEntity,
      CustomerEntity,
      CartEntity,
    ]),
  ],
  exports: [TypeOrmModule],
})
export class DataBaseModule {}
