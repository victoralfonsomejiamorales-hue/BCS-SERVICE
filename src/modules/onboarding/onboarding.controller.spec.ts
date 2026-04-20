import { Test, TestingModule } from '@nestjs/testing';
import { OnboardingController } from './onboarding.controller';
import { OnboardingService } from './onboarding.service';
import { CreateOnboardingDto } from './dto/create-onboarding.dto';
import { CryptoService } from '../../common/helpers/crypto.helper';

describe('OnboardingController', () => {
  let controller: OnboardingController;
  let service: OnboardingService;

  const mockDto: CreateOnboardingDto = {
    name: 'John Doe',
    document: '1234567890',
    email: 'john@example.com',
  } as CreateOnboardingDto;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [OnboardingController],
      providers: [
        {
          provide: OnboardingService,
          useValue: {
            create: jest.fn(),
          },
        },
        {
          provide: CryptoService,
          useValue: {
            decryptData: jest.fn().mockImplementation(function (this: void) {}),
          },
        },
      ],
    }).compile();

    controller = module.get<OnboardingController>(OnboardingController);
    service = module.get<OnboardingService>(OnboardingService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call service.create with correct dto', async () => {
      const spy = jest
        .spyOn(service, 'create')
        .mockResolvedValue('onboarding-id');

      await controller.create(mockDto);

      expect(spy).toHaveBeenCalledWith(mockDto);
      expect(spy).toHaveBeenCalledTimes(1);
    });

    it('should return the result from service', async () => {
      const onboardingId = 'onboarding-id';
      jest.spyOn(service, 'create').mockResolvedValue(onboardingId);

      const result = await controller.create(mockDto);

      expect(result).toBe(onboardingId);
    });
  });
});
