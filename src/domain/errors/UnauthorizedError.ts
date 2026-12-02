import { AppError } from '@domain/errors/app-error';

// 401: não autenticado (sem token, token inválido/expirado, senha errada)
export class UnauthorizedError extends AppError {
  constructor(message: string) {
    super(message, 401);
  }
}
