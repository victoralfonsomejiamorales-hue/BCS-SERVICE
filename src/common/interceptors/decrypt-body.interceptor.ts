import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';
import { CryptoService } from '../helpers/crypto.helper';

interface EncryptedBody {
  data?: string;
}

@Injectable()
export class DecryptBodyInterceptor<T = unknown> implements NestInterceptor {
  constructor(private readonly cryptoService: CryptoService) {}
  private readonly logger = new Logger(DecryptBodyInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const body = request.body as EncryptedBody;

    if (body?.data) {
      try {
        const decryptedPayload = this.cryptoService.decryptData<T>(body.data);
        request.body = decryptedPayload;
      } catch (error) {
        this.logger.error(
          'Error decrypting request body:',
          error instanceof Error ? error.stack : error,
        );

        throw new BadRequestException('Invalid or corrupted encrypted data');
      }
    }

    return next.handle();
  }
}
