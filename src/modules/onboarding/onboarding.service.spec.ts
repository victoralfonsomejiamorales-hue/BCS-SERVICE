import { Test, TestingModule } from '@nestjs/testing';
import { OnboardingService } from './onboarding.service';
import { ConflictException } from '@nestjs/common';
import { CreateOnboardingDto } from './dto/create-onboarding.dto';
import { OnboardingStatus } from './entities/onboarding.entity';
import * as onboardingRepositoryInterface from './repositories/onboarding.repository.interface';
import { CryptoService } from '../../common/helpers/crypto.helper';

describe('OnboardingService', () => {
  let service: OnboardingService;
  let mockOnboardingRepo: jest.Mocked<onboardingRepositoryInterface.IOnboardingRepository>;
  let mockCryptoService: jest.Mocked<CryptoService>;

  const mockDto: CreateOnboardingDto = {
    name: 'John Doe',
    document: '1234567890',
    email: 'john@example.com',
  } as CreateOnboardingDto;

  beforeEach(async () => {
    mockOnboardingRepo = {
      create: jest.fn().mockImplementation(function (this: void) {}),
      findByEmailHash: jest.fn().mockImplementation(function (this: void) {}),
    };

    mockCryptoService = {
      generateBlindIndex: jest
        .fn()
        .mockImplementation(function (this: void) {}),
      encryptData: jest.fn().mockImplementation(function (this: void) {}),
      decryptData: jest.fn().mockImplementation(function (this: void) {}),
    } as unknown as jest.Mocked<CryptoService>;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OnboardingService,
        {
          provide: onboardingRepositoryInterface.ONBOARDING_REPOSITORY,
          useValue: mockOnboardingRepo,
        },
        {
          provide: CryptoService,
          useValue: mockCryptoService,
        },
      ],
    }).compile();

    service = module.get<OnboardingService>(OnboardingService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create onboarding successfully', async () => {
      const emailHash = 'hashed-email';
      const encryptedName = 'encrypted-name';
      const encryptedDocument = 'encrypted-document';
      const encryptedEmail = 'encrypted-email';
      const onboardingId = 'onboarding-id';

      mockCryptoService.generateBlindIndex.mockReturnValue(emailHash);
      mockCryptoService.encryptData
        .mockReturnValueOnce(encryptedName)
        .mockReturnValueOnce(encryptedDocument)
        .mockReturnValueOnce(encryptedEmail);
      mockOnboardingRepo.findByEmailHash.mockResolvedValue(null);
      mockOnboardingRepo.create.mockResolvedValue(onboardingId);

      const result = await service.create(mockDto);

      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(mockCryptoService.generateBlindIndex).toHaveBeenCalledWith(
        mockDto.email,
      );
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(mockOnboardingRepo.findByEmailHash).toHaveBeenCalledWith(
        emailHash,
        OnboardingStatus.PENDING,
      );
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(mockCryptoService.encryptData).toHaveBeenCalledWith(mockDto.name);
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(mockCryptoService.encryptData).toHaveBeenCalledWith(
        mockDto.document,
      );
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(mockCryptoService.encryptData).toHaveBeenCalledWith(mockDto.email);
      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(mockOnboardingRepo.create).toHaveBeenCalledWith({
        name: encryptedName,
        document: encryptedDocument,
        email: encryptedEmail,
        emailHash,
      });
      expect(result).toBe(onboardingId);
    });

    it('should throw ConflictException if pending onboarding exists', async () => {
      const emailHash = 'hashed-email';
      mockCryptoService.generateBlindIndex.mockReturnValue(emailHash);
      mockOnboardingRepo.findByEmailHash.mockResolvedValue('existing-id');

      await expect(service.create(mockDto)).rejects.toThrow(ConflictException);
      await expect(service.create(mockDto)).rejects.toThrow(
        'An onboarding request is already pending for this email.',
      );
    });

    it('should not call create if pending onboarding exists', async () => {
      const emailHash = 'hashed-email';
      mockCryptoService.generateBlindIndex.mockReturnValue(emailHash);
      mockOnboardingRepo.findByEmailHash.mockResolvedValue('existing-id');

      await expect(service.create(mockDto)).rejects.toThrow();

      // eslint-disable-next-line @typescript-eslint/unbound-method
      expect(mockOnboardingRepo.create).not.toHaveBeenCalled();
    });
  });
});
