import { AppError } from '@domain/errors/app-error';

// 403: autenticado, mas sem permissão para essa ação
export class ForbiddenError extends AppError {
  constructor(message: string) {
    super(message, 403);
  }
}
