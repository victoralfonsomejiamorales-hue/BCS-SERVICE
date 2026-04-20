import { CreateOnboardingDto } from '../dto/create-onboarding.dto';
import { OnboardingStatus } from '../entities/onboarding.entity';

export interface IOnboardingRepository {
  create(data: CreateOnboardingDto): Promise<string>;
  findByEmailHash(
    emailHash: string,
    status?: OnboardingStatus.PENDING,
  ): Promise<string | null>;
}

export const ONBOARDING_REPOSITORY = 'ONBOARDING_REPOSITORY';
