// Primeiro import: valida o .env. Se algo estiver errado, nada sobe.
import '@main/config/env';
import express, { Express } from 'express';
import { createRateLimiters, setupSecurity } from '@main/config/security';
import { setupSwagger } from '@main/config/swagger';
import { AppContainer } from '@main/container';
import { makeAuthRoutes } from '@infrastructure/http/routes/auth.routes';
import { makeMeRoutes } from '@infrastructure/http/routes/me.routes';
import { makePokedexRoutes } from '@infrastructure/http/routes/pokedex.routes';
import { makePokemonRoutes } from '@infrastructure/http/routes/pokemon.routes';
import { makeTrainerRoutes } from '@infrastructure/http/routes/trainer.routes';
import { errorHandler } from '@infrastructure/http/middlewares/errorHandler';

// Monta a API sem abrir porta. O server.ts chama com Prisma e escuta a porta;
// os testes chamam com repositórios em memória e usam o Supertest.
export function createApp(container: AppContainer): Express {
  const app = express();
  const limiters = createRateLimiters();

  // Helmet, CORS, trust proxy e rate limiter
  setupSecurity(app, limiters);

  // Limite de tamanho do body: evita requisições gigantes
  app.use(express.json({ limit: '10kb' }));

  // Health check: usado pelo Render (e pelo Docker) para saber se a API está de pé
  app.get('/health', (_req, res) => {
    // #swagger.ignore = true
    res.status(200).json({ status: 'ok' });
  });

  // Swagger UI em /api/docs
  setupSwagger(app);

  // Brute force: o limitador de login fica só na rota de login
  app.use('/api/v1/auth/login', limiters.login);
  app.use('/api/v1/auth', makeAuthRoutes(container));
  app.use('/api/v1/me', makeMeRoutes(container));
  app.use('/api/v1/pokedex', makePokedexRoutes(container));
  app.use('/api/v1/pokemons', makePokemonRoutes(container));
  app.use('/api/v1/trainers', makeTrainerRoutes(container));

  // Precisa ser o último: recebe os erros de todas as rotas
  app.use(errorHandler);

  return app;
}
