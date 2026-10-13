import { NextFunction, Request, Response } from 'express';
import { ZodType } from 'zod';
import { AppError } from '@domain/errors/app-error';

interface ValidationSchemas {
  body?: ZodType;
  params?: ZodType;
  query?: ZodType;
}

type RequestPart = 'params' | 'query' | 'body';

/**
 * Valida body, params e query com Zod antes de chegar ao controller.
 * Erros viram AppError 400 e seguem para o errorHandler global.
 */
export const validate =
  (schemas: ValidationSchemas) =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const problems: string[] = [];

    for (const part of ['params', 'query', 'body'] as RequestPart[]) {
      const schema = schemas[part];
      if (!schema) continue;

      const result = schema.safeParse(req[part]);

      if (!result.success) {
        for (const issue of result.error.issues) {
          const path = issue.path.length ? `.${issue.path.join('.')}` : '';
          problems.push(`${part}${path}: ${issue.message}`);
        }
        continue;
      }

      // No Express 5, req.query é somente leitura: só o body é substituído
      // pelo valor já validado/normalizado (trim, defaults, coerções).
      if (part === 'body') req.body = result.data;
    }

    if (problems.length > 0) {
      throw new AppError(`Dados inválidos - ${problems.join('; ')}`, 400);
    }

    next();
  };
