import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SeedService } from './seed.service';
import {
  Product,
  ProductSchema,
} from '../modules/products/entities/product.entity';
import { appModuleConfig } from '../config/app-module.config';

@Module({
  imports: [
    ...appModuleConfig,
    MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }]),
  ],
  providers: [SeedService],
})
export class SeedModule {}
