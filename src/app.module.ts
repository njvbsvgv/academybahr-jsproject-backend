import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { createObserveModule } from '@nestjs/observe';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserModule } from './user/user.module.js';
import { DataBaseModule } from './data-base-module/data-base-module.module.js';
import { AuthenticationModule } from './authentication/authentication.module.js';
import { ProductsModule } from './products/products.module.js';
import { TypesModule } from './types/types.module.js';
import { StorageModule } from './storage/storage.module.js';
import { TokenModule } from './token/token.module.js';
import { ProductCommentModule } from './product-comment/product-comment.module.js';
import { ShoppingCartModule } from './shopping-cart/shopping-cart.module.js';
import pg from "pg"

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        url: configService.get<string>('DATABASE_URL'),
        autoLoadEntities: true,
        synchronize: true,
        logging: true,
        driver: pg
      }),
    }),
    DataBaseModule,
    UserModule,
    AuthenticationModule,
    ProductsModule,
    TypesModule,
    StorageModule,
    TokenModule,
    ProductCommentModule,
    ShoppingCartModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
