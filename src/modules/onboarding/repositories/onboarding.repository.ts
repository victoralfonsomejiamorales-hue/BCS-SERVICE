import { Injectable } from '@nestjs/common';
import { IOnboardingRepository } from './onboarding.repository.interface';
import { CreateOnboardingDto } from '../dto/create-onboarding.dto';
import { InjectModel } from '@nestjs/mongoose';
import {
  Onboarding,
  OnboardingDocument,
  OnboardingStatus,
} from '../entities/onboarding.entity';
import { Model } from 'mongoose';

@Injectable()
export class OnboardingRepository implements IOnboardingRepository {
  constructor(
    @InjectModel(Onboarding.name)
    private readonly onboardingModel: Model<OnboardingDocument>,
  ) {}

  async findByEmailHash(
    emailHash: string,
    status?: OnboardingStatus.PENDING,
  ): Promise<string | null> {
    const onboarding = await this.onboardingModel.findOne({
      emailHash,
      status,
    });
    return onboarding?.requestId || null;
  }

  async create(data: CreateOnboardingDto): Promise<string> {
    const onboarding = await this.onboardingModel.create(data);
    return onboarding.requestId;
  }
}
