import { Injectable, NotFoundException, Inject } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { GetProductsDto } from './dto/get-products.dto';
import * as productRepositoryInterface from './repositories/product.repository.interface';

@Injectable()
export class ProductsService {
  constructor(
    @Inject(productRepositoryInterface.PRODUCT_REPOSITORY)
    private readonly productRepo: productRepositoryInterface.IProductRepository,
  ) {}

  async findAll(filters?: GetProductsDto) {
    return await this.productRepo.findAll(filters);
  }

  async findOne(id: string) {
    const product = await this.productRepo.findById(id);
    if (!product) throw new NotFoundException(`Producto ${id} no encontrado`);
    return product;
  }

  async create(dto: CreateProductDto) {
    return await this.productRepo.create(dto);
  }
}
