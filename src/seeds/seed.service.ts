import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { Product } from '../modules/products/entities/product.entity';
import { productsSeed } from './products.seed';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: mongoose.Model<Product>,
  ) {}

  async runSeed() {
    await this.productModel.deleteMany({});

    await this.productModel.insertMany(productsSeed);

    return 'Seed ejecutado con éxito';
  }
}
