import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Product,
  ProductDocument,
  ProductStatus,
} from '../entities/product.entity';
import { IProductRepository } from './product.repository.interface';
import { GetProductsDto } from '../dto/get-products.dto';

@Injectable()
export class ProductRepository implements IProductRepository {
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  async findAll(filters?: GetProductsDto): Promise<Product[]> {
    const { search } = filters || {};

    return await this.productModel
      .find({
        status: ProductStatus.ACTIVE,
        ...(search
          ? {
              $or: [
                { name: { $regex: search, $options: 'i' } },
                { description: { $regex: search, $options: 'i' } },
              ],
            }
          : {}),
      })
      .select(
        '_id name description interestRate minimumAmount createdAt updatedAt',
      )
      .exec();
  }

  async findById(id: string): Promise<Product | null> {
    return this.productModel.findById(id).exec();
  }

  async create(data: Partial<Product>): Promise<Product> {
    const product = new this.productModel(data);
    return product.save();
  }
}
