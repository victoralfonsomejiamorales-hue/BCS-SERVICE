import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { Logger } from '@nestjs/common';
import Configuration from './env.config';
import { envValidationSchema } from './env.validation.config';
import { ThrottlerModule } from '@nestjs/throttler';

export const appModuleConfig = [
  ConfigModule.forRoot({
    load: [Configuration],
    isGlobal: true,
    validationSchema: envValidationSchema,
  }),

  MongooseModule.forRootAsync({
    inject: [ConfigService],
    useFactory: (configService: ConfigService) => {
      const logger = new Logger('MongooseModule');
      logger.log('Connecting to MongoDB...');
      return {
        uri: configService.get('mongodbUri'),
        onConnectionCreate: (connection) => {
          connection.on('connected', () => {
            logger.log('Connected to MongoDB');
          });
          connection.on('error', (error) =>
            logger.error('Database error', error),
          );
          return connection;
        },
      };
    },
  }),

  ThrottlerModule.forRoot([
    {
      name: 'short',
      ttl: 1000,
      limit: 10,
    },
    {
      name: 'medium',
      ttl: 60000,
      limit: 100,
    },
    {
      name: 'long',
      ttl: 900000,
      limit: 500,
    },
  ]),
];
