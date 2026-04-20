import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { OnboardingService } from './onboarding.service';
import { OnboardingController } from './onboarding.controller';
import { OnboardingRepository } from './repositories/onboarding.repository';
import { Onboarding, OnboardingSchema } from './entities/onboarding.entity';
import { ONBOARDING_REPOSITORY } from './repositories/onboarding.repository.interface';
import { CryptoService } from 'src/common/helpers/crypto.helper';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Onboarding.name, schema: OnboardingSchema },
    ]),
  ],
  controllers: [OnboardingController],
  providers: [
    OnboardingService,
    CryptoService,
    {
      provide: ONBOARDING_REPOSITORY,
      useClass: OnboardingRepository,
    },
  ],
})
export class OnboardingModule {}
