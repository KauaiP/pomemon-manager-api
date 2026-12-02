import { Express, Request, RequestHandler, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from '@main/config/env';

const FIFTEEN_MINUTES = 15 * 60 * 1000;

const tooManyRequests =
  (message: string) =>
  (_req: Request, res: Response): void => {
    res.status(429).json({ statusCode: 429, message });
  };

export interface RateLimiters {
  api: RequestHandler;
  login: RequestHandler;
}

// Criados a cada createApp(): cada instância da API (e cada arquivo de teste)
// tem os seus próprios contadores.
export const createRateLimiters = (): RateLimiters => ({
  // Limite geral da API: evita que um único IP sobrecarregue o servidor
  api: rateLimit({
    windowMs: FIFTEEN_MINUTES,
    limit: env.RATE_LIMIT_MAX,
    standardHeaders: 'draft-8', // devolve o cabeçalho RateLimit com quanto falta
    legacyHeaders: false,
    handler: tooManyRequests('Muitas requisições. Tente novamente em alguns minutos'),
  }),

  // Login contra brute force: só contam as tentativas que FALHAM (senha errada).
  // Quem acerta não gasta o limite; quem erra demais espera 15 minutos.
  login: rateLimit({
    windowMs: FIFTEEN_MINUTES,
    limit: env.LOGIN_RATE_LIMIT_MAX,
    skipSuccessfulRequests: true,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: tooManyRequests('Muitas tentativas de login falharam. Aguarde 15 minutos'),
  }),
});

const corsOrigin =
  env.CORS_ORIGIN === '*'
    ? '*'
    : env.CORS_ORIGIN.split(',').map((origin) => origin.trim());

export const setupSecurity = (app: Express, limiters: RateLimiters): void => {
  // Atrás de um proxy (Render, Fly, Railway) o IP real vem no X-Forwarded-For.
  // Sem isso, o rate limiter veria todo mundo com o IP do proxy.
  app.set('trust proxy', env.TRUST_PROXY);

  // Helmet: cabeçalhos HTTP de proteção (CSP, X-Frame-Options, HSTS, nosniff...)
  // e remove o X-Powered-By, que revelaria que o servidor é Express
  app.use(helmet());

  // CORS: quais sites (front-ends) podem chamar a API pelo navegador
  app.use(
    cors({
      origin: corsOrigin,
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }),
  );

  app.use('/api/v1', limiters.api);
};
