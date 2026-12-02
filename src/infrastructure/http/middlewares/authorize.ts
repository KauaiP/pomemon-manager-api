import { NextFunction, Request, RequestHandler, Response } from 'express';
import { Role } from '@domain/entities/Role';
import { ForbiddenError } from '@domain/errors/ForbiddenError';
import { UnauthorizedError } from '@domain/errors/UnauthorizedError';

// RBAC. Sempre depois do ensureAuthenticated.

/** Só deixa passar quem tem um dos papéis informados. */
export const authorize =
  (...roles: Role[]): RequestHandler =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) throw new UnauthorizedError('Token não informado');
    if (!roles.includes(req.user.role)) {
      throw new ForbiddenError('Você não tem permissão para esta ação');
    }
    next();
  };

/** Deixa passar o dono do recurso (id na URL) ou quem tem um dos papéis informados. */
export const authorizeSelfOr =
  (paramName: string, ...roles: Role[]): RequestHandler =>
  (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) throw new UnauthorizedError('Token não informado');
    const isOwner = req.params[paramName] === req.user.id;
    if (!isOwner && !roles.includes(req.user.role)) {
      throw new ForbiddenError('Você só pode alterar a sua própria conta');
    }
    next();
  };
