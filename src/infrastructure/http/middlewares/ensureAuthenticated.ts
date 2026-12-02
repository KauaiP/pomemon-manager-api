import { NextFunction, Request, RequestHandler, Response } from 'express';
import { UnauthorizedError } from '@domain/errors/UnauthorizedError';
import { ITokenProvider } from '@domain/providers/ITokenProvider';

// Lê "Authorization: Bearer <token>", valida o JWT e coloca o treinador em req.user.
export const ensureAuthenticated =
  (tokenProvider: ITokenProvider): RequestHandler =>
  (req: Request, _res: Response, next: NextFunction): void => {
    const header = req.headers.authorization;
    if (!header) throw new UnauthorizedError('Token não informado');

    const [scheme, token, ...rest] = header.split(' ');
    if (scheme?.toLowerCase() !== 'bearer' || !token || rest.length > 0) {
      throw new UnauthorizedError('Use o formato: Authorization: Bearer <token>');
    }

    const { sub, role } = tokenProvider.verifyAccessToken(token);
    req.user = { id: sub, role };
    next();
  };
