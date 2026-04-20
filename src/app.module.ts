import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { OnboardingModule } from './modules/onboarding/onboarding.module';
import { ProductsModule } from './modules/products/products.module';
import { SimulatorModule } from './modules/simulator/simulator.module';
import { LoggerMiddleware } from './common/middlewares/logger.middleware';
import { appModuleConfig } from './config/app-module.config';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard } from '@nestjs/throttler';

@Module({
  imports: [
    ...appModuleConfig,
    OnboardingModule,
    ProductsModule,
    SimulatorModule,
  ],
  controllers: [],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(LoggerMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
