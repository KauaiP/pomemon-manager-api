import { RequestHandler } from 'express';
import { ensureAuthenticated } from '@infrastructure/http/middlewares/ensureAuthenticated';
import { AppContainer } from '@main/container';

export const makeAuthMiddleware = (container: AppContainer): RequestHandler =>
  ensureAuthenticated(container.tokenProvider);
