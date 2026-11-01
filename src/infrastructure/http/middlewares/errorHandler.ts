import { Request, Response, NextFunction } from 'express';
import { AppError } from '@domain/errors/app-error';

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  if (error instanceof AppError) {
    return res
      .status(error.statusCode)
      .json({ statusCode: error.statusCode, message: error.message });
  }

  // JSON mal formatado no body (erro lançado pelo express.json())
  if (error instanceof SyntaxError && 'body' in error) {
    return res
      .status(400)
      .json({ statusCode: 400, message: 'JSON inválido no corpo da requisição' });
  }

  console.error(error);
  return res
    .status(500)
    .json({ statusCode: 500, message: 'Erro interno no servidor.' });
}
