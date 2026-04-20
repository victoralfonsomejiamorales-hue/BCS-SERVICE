import { Body, Controller, Post, UseInterceptors } from '@nestjs/common';
import { OnboardingService } from './onboarding.service';
import { CreateOnboardingDto } from './dto/create-onboarding.dto';
import { DecryptBodyInterceptor } from '../../common/interceptors/decrypt-body.interceptor';

@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @Post()
  @UseInterceptors(DecryptBodyInterceptor<CreateOnboardingDto>)
  async create(@Body() dto: CreateOnboardingDto) {
    return this.onboardingService.create(dto);
  }
}
