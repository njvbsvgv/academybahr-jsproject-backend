import { Module } from '@nestjs/common';
import { ShoppingCartService } from './shopping-cart.service.js';
import { ShoppingCartController } from './shopping-cart.controller.js';

@Module({
  controllers: [ShoppingCartController],
  providers: [ShoppingCartService],
})
export class ShoppingCartModule {}
