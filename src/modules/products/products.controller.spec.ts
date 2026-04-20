import { Test, TestingModule } from '@nestjs/testing';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { GetProductsDto } from './dto/get-products.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { Product, ProductStatus } from './entities/product.entity';

describe('ProductsController', () => {
  let controller: ProductsController;
  let service: ProductsService;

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
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: {
            findAll: jest.fn(),
            findOne: jest.fn(),
            create: jest.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should call service.findAll with correct filters', async () => {
      const filters: GetProductsDto = { search: 'Ahorros' };
      const spy = jest
        .spyOn(service, 'findAll')
        .mockResolvedValue([mockProduct]);

      await controller.findAll(filters);

      expect(spy).toHaveBeenCalledWith(filters);
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should return the result from service', async () => {
      const filters: GetProductsDto = { search: 'Ahorros' };
      jest.spyOn(service, 'findAll').mockResolvedValue([mockProduct]);

      const result = await controller.findAll(filters);

      expect(result).toEqual([mockProduct]);
    });
  });

  describe('findOne', () => {
    it('should call service.findOne with correct id', async () => {
      const spy = jest.spyOn(service, 'findOne').mockResolvedValue(mockProduct);

      await controller.findOne('1');

      expect(spy).toHaveBeenCalledWith('1');
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should return the result from service', async () => {
      jest.spyOn(service, 'findOne').mockResolvedValue(mockProduct);

      const result = await controller.findOne('1');

      expect(result).toEqual(mockProduct);
    });
  });

  describe('create', () => {
    it('should call service.create with correct dto', async () => {
      const dto: CreateProductDto = {
        name: 'New Product',
        description: 'Test',
        interestRate: 5,
        minimumAmount: 500,
      };
      const spy = jest.spyOn(service, 'create').mockResolvedValue(mockProduct);

      await controller.create(dto);

      expect(spy).toHaveBeenCalledWith(dto);
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should return the result from service', async () => {
      const dto: CreateProductDto = {
        name: 'New Product',
        description: 'Test',
        interestRate: 5,
        minimumAmount: 500,
      };
      jest.spyOn(service, 'create').mockResolvedValue(mockProduct);

      const result = await controller.create(dto);

      expect(result).toEqual(mockProduct);
    });
  });
});
