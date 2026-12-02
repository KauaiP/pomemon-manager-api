import { Router } from 'express';
import { validate } from '@infrastructure/http/middlewares/validate';
import {
  captureIdParamSchema,
  catchBodySchema,
} from '@infrastructure/http/schemas/me.schemas';
import { makeAuthMiddleware } from '@main/factories/makeAuthMiddleware';
import { AppContainer } from '@main/container';
import { makeMeController } from '@main/factories/makeMeFactory';

// Todas as rotas /me exigem token: o treinador é sempre quem está logado.
export function makeMeRoutes(container: AppContainer): Router {
  const meRoutes = Router();
  const meController = makeMeController(container);
  const authenticate = makeAuthMiddleware(container);

  meRoutes.use(authenticate);

  meRoutes.get('/', (req, res) => {
    /*
    #swagger.tags = ['Me']
    #swagger.summary = 'Dados do treinador autenticado'
    #swagger.security = [{ "bearerAuth": [] }]
    #swagger.responses[200] = { description: 'Perfil', content: { 'application/json': { schema: { $ref: '#/components/schemas/Trainer' } } } }
    #swagger.responses[401] = { description: 'Sem token ou token inválido' }
  */
    return meController.profile(req, res);
  });

  meRoutes.get('/team', (req, res) => {
    /*
    #swagger.tags = ['Me']
    #swagger.summary = 'Time do treinador autenticado'
    #swagger.security = [{ "bearerAuth": [] }]
    #swagger.responses[200] = { description: 'Time ativo' }
    #swagger.responses[401] = { description: 'Sem token ou token inválido' }
  */
    return meController.team(req, res);
  });

  meRoutes.post('/team/catch', validate({ body: catchBodySchema }), (req, res) => {
    /*
    #swagger.tags = ['Me']
    #swagger.summary = 'Captura um Pokémon para o próprio time'
    #swagger.description = 'O treinador vem do token JWT. Regra: máximo de 6 Pokémon no time ativo.'
    #swagger.security = [{ "bearerAuth": [] }]
    #swagger.requestBody = {
      required: true,
      content: { 'application/json': { schema: { $ref: '#/components/schemas/CaptureInput' } } }
    }
    #swagger.responses[201] = { description: 'Pokémon capturado' }
    #swagger.responses[400] = { description: 'Dados inválidos' }
    #swagger.responses[401] = { description: 'Sem token ou token inválido' }
    #swagger.responses[404] = { description: 'Pokémon não existe na PokéAPI' }
    #swagger.responses[422] = { description: 'Time ativo já está cheio (6 Pokémon)' }
    #swagger.responses[502] = { description: 'PokéAPI indisponível' }
  */
    return meController.catch(req, res);
  });

  meRoutes.delete(
    '/team/:captureId',
    validate({ params: captureIdParamSchema }),
    (req, res) => {
      /*
    #swagger.tags = ['Me']
    #swagger.summary = 'Solta um Pokémon do próprio time'
    #swagger.description = 'Use o id da captura (campo "id" de cada item em GET /me/team). Só o dono pode soltar.'
    #swagger.security = [{ "bearerAuth": [] }]
    #swagger.responses[204] = { description: 'Pokémon solto' }
    #swagger.responses[401] = { description: 'Sem token ou token inválido' }
    #swagger.responses[403] = { description: 'A captura é de outro treinador' }
    #swagger.responses[404] = { description: 'Captura não encontrada' }
  */
      return meController.release(req, res);
    },
  );

  return meRoutes;
}
