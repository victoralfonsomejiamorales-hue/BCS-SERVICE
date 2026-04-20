import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export enum ProductStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, trim: true })
  description: string;

  @Prop({ required: true, min: 0, max: 100 })
  interestRate?: number;

  @Prop({ required: true, min: 0, default: 0 })
  minimumAmount: number;

  @Prop({
    type: [
      {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true, trim: true },
      },
    ],
    default: [],
  })
  benefits: {
    title: string;
    description: string;
  }[];

  @Prop({
    type: [
      {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true, trim: true },
      },
    ],
    default: [],
  })
  features: {
    title: string;
    description: string;
  }[];

  @Prop({
    type: [{ type: String, trim: true }],
    default: [],
  })
  requirements: string[];

  @Prop({
    required: true,
    type: String,
    enum: ProductStatus,
    default: ProductStatus.ACTIVE,
  })
  status: ProductStatus;
}

export type ProductDocument = HydratedDocument<Product>;
export const ProductSchema = SchemaFactory.createForClass(Product);

ProductSchema.index({ status: 1 });
