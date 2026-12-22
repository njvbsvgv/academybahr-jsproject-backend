import { Module } from '@nestjs/common';
import { ProductCommentService } from './product-comment.service.js';
import { ProductCommentController } from './product-comment.controller.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductCommentEntity } from '../entitys/product-comment.entiry.js';
import { ProductCommentDisLikeEntity, ProductCommentLikeEntity } from '../entitys/linke-dislike.entity.js';
import { ProductsService } from '../products/products.service.js';
import { ProductEntity } from '../entitys/product.entity.js';
import { ProductsModule } from '../products/products.module.js';

@Module({
  imports: [ProductsModule, TypeOrmModule.forFeature([ProductCommentEntity, ProductCommentLikeEntity, ProductCommentDisLikeEntity, ProductEntity])],
  controllers: [ProductCommentController],
  providers: [ProductCommentService],
})
export class ProductCommentModule {}
