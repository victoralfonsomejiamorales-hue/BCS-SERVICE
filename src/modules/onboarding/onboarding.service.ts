import { ConflictException, Inject, Injectable } from '@nestjs/common';
import * as onboardingRepositoryInterface from './repositories/onboarding.repository.interface';
import { CreateOnboardingDto } from './dto/create-onboarding.dto';
import { CryptoService } from '../../common/helpers/crypto.helper';
import { OnboardingStatus } from './entities/onboarding.entity';

@Injectable()
export class OnboardingService {
  constructor(
    @Inject(onboardingRepositoryInterface.ONBOARDING_REPOSITORY)
    private readonly onboardingRepo: onboardingRepositoryInterface.IOnboardingRepository,
    private readonly cryptoService: CryptoService,
  ) {}

  async create(onboardingData: CreateOnboardingDto): Promise<string> {
    const emailHash = this.cryptoService.generateBlindIndex(
      onboardingData.email,
    );

    const hasPendingOnboarding = await this.onboardingRepo.findByEmailHash(
      emailHash,
      OnboardingStatus.PENDING,
    );

    if (hasPendingOnboarding !== null) {
      throw new ConflictException(
        'An onboarding request is already pending for this email.',
      );
    }

    const nameEncrypted = this.cryptoService.encryptData(onboardingData.name);
    const documentEncrypted = this.cryptoService.encryptData(
      onboardingData.document,
    );
    const emailEncrypted = this.cryptoService.encryptData(onboardingData.email);

    return await this.onboardingRepo.create({
      name: nameEncrypted,
      document: documentEncrypted,
      email: emailEncrypted,
      emailHash,
    });
  }
}
