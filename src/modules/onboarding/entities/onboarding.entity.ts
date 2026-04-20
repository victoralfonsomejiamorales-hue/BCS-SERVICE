import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { randomUUID } from 'node:crypto';

export enum OnboardingStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  DECLINED = 'DECLINED',
}

@Schema({ timestamps: true })
export class Onboarding {
  @Prop({ unique: true, default: () => randomUUID() })
  requestId: string;

  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  document: string;

  @Prop({ required: true, trim: true })
  email: string;

  @Prop({ required: true, trim: true })
  emailHash: string;

  @Prop({
    required: true,
    enum: OnboardingStatus,
    default: OnboardingStatus.PENDING,
  })
  status: OnboardingStatus;
}

export type OnboardingDocument = HydratedDocument<Onboarding>;
export const OnboardingSchema = SchemaFactory.createForClass(Onboarding);

OnboardingSchema.index({ emailHash: 1, status: 1 });
