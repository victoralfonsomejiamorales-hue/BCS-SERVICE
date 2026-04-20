/* eslint-disable @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access, @typescript-eslint/no-unsafe-return */
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import cryptoJs from 'crypto-js';

@Injectable()
export class CryptoService {
  constructor(private readonly configService: ConfigService) {}

  generateBlindIndex(text: string): string {
    const secret = this.configService.get<string>('HASH_SECRET');

    if (!secret) {
      throw new Error('HASH_SECRET is not defined in environment variables');
    }

    if (!text || typeof text !== 'string') {
      throw new Error('Invalid text provided for hashing');
    }

    const normalizedText = text.trim().toLowerCase();

    const hash = cryptoJs.HmacSHA256(normalizedText, secret);

    return hash.toString(cryptoJs.enc.Hex);
  }

  encryptData(data: unknown): string {
    const SECRET_KEY = this.configService.get<string>('SECRET_KEY');

    if (!SECRET_KEY) {
      throw new Error('SECRET_KEY is not defined in environment variables');
    }

    try {
      const stringifiedData = JSON.stringify(data);

      const cipherText = cryptoJs.AES.encrypt(
        stringifiedData,
        SECRET_KEY,
      ).toString();
      return cipherText as string;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error occurred';
      throw new Error(`Encryption failed: ${errorMessage}`);
    }
  }

  decryptData<T = unknown>(cipherText: string): T {
    const SECRET_KEY = this.configService.get<string>('SECRET_KEY');

    if (!SECRET_KEY) {
      throw new Error('SECRET_KEY is not defined in environment variables');
    }

    if (
      !cipherText ||
      typeof cipherText !== 'string' ||
      cipherText.trim() === ''
    ) {
      throw new Error(
        'Invalid cipherText provided: must be a non-empty string',
      );
    }

    try {
      const bytes = cryptoJs.AES.decrypt(cipherText, SECRET_KEY);
      const originalText = bytes.toString(cryptoJs.enc.Utf8);

      if (!originalText || originalText.trim() === '') {
        throw new Error(
          'Decryption failed - empty or invalid result. This may indicate wrong key or corrupted data.',
        );
      }

      const parsed: unknown = JSON.parse(originalText);
      return parsed as T;
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new Error('Decryption failed - decrypted data is not valid JSON');
      }

      if (
        error instanceof Error &&
        error.message.startsWith('Decryption failed')
      ) {
        throw error;
      }

      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error occurred';
      throw new Error(`Decryption failed: ${errorMessage}`);
    }
  }
}
