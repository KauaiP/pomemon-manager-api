import { RequestHandler, Router } from 'express';
import { validate } from '@infrastructure/http/middlewares/validate';
import {
  loginBodySchema,
  refreshTokenBodySchema,
  registerBodySchema,
} from '@infrastructure/http/schemas/auth.schemas';
import { AppContainer } from '@main/container';
import { makeAuthController } from '@main/factories/makeAuthFactory';

export function makeAuthRoutes(
  container: AppContainer,
  loginRateLimiter: RequestHandler,
): Router {
  const authRoutes = Router();
  const authController = makeAuthController(container);

  authRoutes.post('/register', validate({ body: registerBodySchema }), (req, res) => {
    /*
    #swagger.tags = ['Auth']
    #swagger.summary = 'Cadastra um treinador (senha guardada com bcrypt)'
    #swagger.description = 'Todo cadastro nasce com o papel TRAINER.'
    #swagger.requestBody = {
      required: true,
      content: { 'application/json': { schema: { $ref: '#/components/schemas/RegisterInput' } } }
    }
    #swagger.responses[201] = { description: 'Treinador criado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Trainer' } } } }
    #swagger.responses[400] = { description: 'Dados inválidos ou senha fraca' }
    #swagger.responses[409] = { description: 'E-mail já cadastrado' }
  */
    return authController.register(req, res);
  });

  // loginRateLimiter: proteção contra brute force (tentativas de adivinhar a senha)
  authRoutes.post(
    '/login',
    loginRateLimiter,
    validate({ body: loginBodySchema }),
    (req, res) => {
      /*
    #swagger.tags = ['Auth']
    #swagger.summary = 'Autentica e devolve o access token (JWT) e o refresh token'
    #swagger.requestBody = {
      required: true,
      content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginInput' } } }
    }
    #swagger.responses[200] = { description: 'Autenticado', content: { 'application/json': { schema: { $ref: '#/components/schemas/LoginResponse' } } } }
    #swagger.responses[401] = { description: 'E-mail ou senha inválidos' }
    #swagger.responses[429] = { description: 'Muitas tentativas falhas: aguarde' }
  */
      return authController.signIn(req, res);
    },
  );

  authRoutes.post('/refresh', validate({ body: refreshTokenBodySchema }), (req, res) => {
    /*
    #swagger.tags = ['Auth']
    #swagger.summary = 'Troca o refresh token por um novo par de tokens'
    #swagger.description = 'Cada refresh token só pode ser usado uma vez (rotação).'
    #swagger.requestBody = {
      required: true,
      content: { 'application/json': { schema: { $ref: '#/components/schemas/RefreshInput' } } }
    }
    #swagger.responses[200] = { description: 'Novos tokens' }
    #swagger.responses[401] = { description: 'Refresh token inválido, expirado ou já usado' }
  */
    return authController.refresh(req, res);
  });

  authRoutes.post('/logout', validate({ body: refreshTokenBodySchema }), (req, res) => {
    /*
    #swagger.tags = ['Auth']
    #swagger.summary = 'Encerra a sessão (revoga o refresh token)'
    #swagger.requestBody = {
      required: true,
      content: { 'application/json': { schema: { $ref: '#/components/schemas/RefreshInput' } } }
    }
    #swagger.responses[204] = { description: 'Sessão encerrada' }
  */
    return authController.signOut(req, res);
  });

  return authRoutes;
}
