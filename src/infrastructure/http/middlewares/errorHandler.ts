import { Request, Response, NextFunction } from 'express';
import { AppError } from '@domain/errors/app-error';

// Erros do express.json(): JSON quebrado (400) ou body grande demais (413)
const isBodyParserError = (error: unknown): error is { status: number; type: string } =>
  typeof error === 'object' &&
  error !== null &&
  typeof (error as { status?: unknown }).status === 'number' &&
  typeof (error as { type?: unknown }).type === 'string';

const BODY_ERRORS: Record<string, string> = {
  'entity.parse.failed': 'JSON inválido no corpo da requisição',
  'entity.too.large': 'Corpo da requisição grande demais (máx. 10kb)',
};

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

  if (isBodyParserError(error) && error.status < 500) {
    return res.status(error.status).json({
      statusCode: error.status,
      message: BODY_ERRORS[error.type] ?? 'Requisição inválida',
    });
  }

  // Detalhes do erro só no log do servidor, nunca na resposta
  console.error(error);
  return res.status(500).json({ statusCode: 500, message: 'Erro interno no servidor.' });
}
