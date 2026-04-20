import { GetProductsDto } from '../dto/get-products.dto';
import { Product } from '../entities/product.entity';

export interface IProductRepository {
  findAll(filters?: GetProductsDto): Promise<Product[]>;
  findById(id: string): Promise<Product | null>;
  create(data: Partial<Product>): Promise<Product>;
}

export const PRODUCT_REPOSITORY = 'PRODUCT_REPOSITORY';
