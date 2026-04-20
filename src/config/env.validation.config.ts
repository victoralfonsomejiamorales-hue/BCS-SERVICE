import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  PORT: Joi.number().default(3000),
  MONGO_URI: Joi.string().required(),
  CORS_ORIGIN: Joi.string().required(),
  SECRET_KEY: Joi.string().required(),
  HASH_SECRET: Joi.string().required(),
});
