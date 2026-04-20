import { Test, TestingModule } from '@nestjs/testing';
import { ProductsService } from './products.service';
import { NotFoundException } from '@nestjs/common';
import { GetProductsDto } from './dto/get-products.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { Product, ProductStatus } from './entities/product.entity';
import * as productRepositoryInterface from './repositories/product.repository.interface';

describe('ProductsService', () => {
  let service: ProductsService;
  let mockProductRepo: jest.Mocked<productRepositoryInterface.IProductRepository>;

  const mockProduct: Product = {
    name: 'Cuenta de Ahorros',
    description: 'Test product',
    interestRate: 4.5,
    minimumAmount: 1000,
    benefits: [],
    features: [],
    requirements: [],
    status: ProductStatus.ACTIVE,
  };

  beforeEach(async () => {
    mockProductRepo = {
      findAll: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: productRepositoryInterface.PRODUCT_REPOSITORY,
          useValue: mockProductRepo,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return an array of products', async () => {
      const filters: GetProductsDto = { search: 'Ahorros' };
      mockProductRepo.findAll.mockResolvedValue([mockProduct]);

      const result = await service.findAll(filters);

      expect(mockProductRepo.findAll).toHaveBeenCalledWith(filters);
      expect(result).toEqual([mockProduct]);
    });

    it('should return all products when no filters provided', async () => {
      mockProductRepo.findAll.mockResolvedValue([mockProduct]);

      const result = await service.findAll();

      expect(mockProductRepo.findAll).toHaveBeenCalledWith(undefined);
      expect(result).toEqual([mockProduct]);
    });
  });

  describe('findOne', () => {
    it('should return a product when found', async () => {
      mockProductRepo.findById.mockResolvedValue(mockProduct);

      const result = await service.findOne('1');

      expect(mockProductRepo.findById).toHaveBeenCalledWith('1');
      expect(result).toEqual(mockProduct);
    });

    it('should throw NotFoundException when product not found', async () => {
      mockProductRepo.findById.mockResolvedValue(null);

      await expect(service.findOne('999')).rejects.toThrow(NotFoundException);
      await expect(service.findOne('999')).rejects.toThrow(
        'Producto 999 no encontrado',
      );
    });
  });

  describe('create', () => {
    it('should create and return a new product', async () => {
      const dto: CreateProductDto = {
        name: 'New Product',
        description: 'Test',
        interestRate: 5,
        minimumAmount: 500,
      };

      mockProductRepo.create.mockResolvedValue(mockProduct);

      const result = await service.create(dto);

      expect(mockProductRepo.create).toHaveBeenCalledWith(dto);
      expect(result).toEqual(mockProduct);
    });
  });
});
