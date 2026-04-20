import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';

export interface ApiResponse<T> {
  data?: T;
  error?: Record<string, unknown> | string | null;
  timestamp?: string;
}

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor<
  T,
  ApiResponse<T>
> {
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map(
        (data: T): ApiResponse<T> => ({
          data,
          timestamp: new Date().toISOString(),
        }),
      ),
      catchError((err: unknown) => {
        const status =
          err instanceof HttpException
            ? err.getStatus()
            : HttpStatus.INTERNAL_SERVER_ERROR;

        const exceptionResponse =
          err instanceof HttpException
            ? err.getResponse()
            : 'Internal server error';

        const formattedError: ApiResponse<null> = {
          error:
            typeof exceptionResponse === 'object'
              ? (exceptionResponse as Record<string, unknown>)
              : exceptionResponse,
          timestamp: new Date().toISOString(),
        };

        return throwError(() => new HttpException(formattedError, status));
      }),
    );
  }
}
