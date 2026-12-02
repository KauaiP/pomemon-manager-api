import { Router } from 'express';
import { validate } from '@infrastructure/http/middlewares/validate';
import { authorize, authorizeSelfOr } from '@infrastructure/http/middlewares/authorize';
import {
  changeRoleBodySchema,
  listTrainersQuerySchema,
  trainerIdParamSchema,
  updateTrainerBodySchema,
} from '@infrastructure/http/schemas/trainer.schemas';
import { makeAuthMiddleware } from '@main/factories/makeAuthMiddleware';
import { AppContainer } from '@main/container';
import { makeTrainerController } from '@main/factories/makeTrainerFactory';

// Cadastro de treinador agora é em POST /api/v1/auth/register
export function makeTrainerRoutes(container: AppContainer): Router {
  const trainerRoutes = Router();
  const trainerController = makeTrainerController(container);
  const authenticate = makeAuthMiddleware(container);

  trainerRoutes.get('/', validate({ query: listTrainersQuerySchema }), (req, res) => {
    /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Lista os treinadores (perfil público, sem e-mail)'
    #swagger.parameters['city'] = { in: 'query', description: 'Filtra por cidade', required: false, type: 'string' }
    #swagger.responses[200] = { description: 'Lista de treinadores' }
  */
    return trainerController.list(req, res);
  });

  trainerRoutes.get('/:id', validate({ params: trainerIdParamSchema }), (req, res) => {
    /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Busca um treinador pelo ID (perfil público)'
    #swagger.responses[200] = { description: 'Treinador encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/PublicTrainer' } } } }
    #swagger.responses[400] = { description: 'ID inválido' }
    #swagger.responses[404] = { description: 'Treinador não encontrado' }
  */
    return trainerController.getById(req, res);
  });

  trainerRoutes.get(
    '/:id/team',
    validate({ params: trainerIdParamSchema }),
    (req, res) => {
      /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Lista o time atual de um treinador'
    #swagger.responses[200] = { description: 'Time ativo do treinador' }
    #swagger.responses[400] = { description: 'ID inválido' }
    #swagger.responses[404] = { description: 'Treinador não encontrado' }
  */
      return trainerController.team(req, res);
    },
  );

  trainerRoutes.put(
    '/:id',
    authenticate,
    validate({ params: trainerIdParamSchema, body: updateTrainerBodySchema }),
    authorizeSelfOr('id', 'GYM_LEADER'),
    (req, res) => {
      /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Atualiza um treinador (o próprio ou GYM_LEADER)'
      #swagger.security = [{ "bearerAuth": [] }]
      #swagger.requestBody = {
        required: true,
        content: { 'application/json': { schema: { $ref: '#/components/schemas/TrainerUpdate' } } }
      }
      #swagger.responses[200] = { description: 'Treinador atualizado' }
      #swagger.responses[400] = { description: 'Dados inválidos' }
      #swagger.responses[401] = { description: 'Sem token ou token inválido' }
      #swagger.responses[403] = { description: 'Não é a sua conta' }
      #swagger.responses[404] = { description: 'Treinador não encontrado' }
      #swagger.responses[409] = { description: 'E-mail já cadastrado' }
    */
      return trainerController.update(req, res);
    },
  );

  trainerRoutes.patch(
    '/:id/role',
    authenticate,
    authorize('GYM_LEADER'),
    validate({ params: trainerIdParamSchema, body: changeRoleBodySchema }),
    (req, res) => {
      /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Altera o papel de acesso de um treinador (só GYM_LEADER)'
      #swagger.security = [{ "bearerAuth": [] }]
      #swagger.requestBody = {
        required: true,
        content: { 'application/json': { schema: { $ref: '#/components/schemas/RoleInput' } } }
      }
      #swagger.responses[200] = { description: 'Papel alterado' }
      #swagger.responses[400] = { description: 'Papel inválido' }
      #swagger.responses[401] = { description: 'Sem token ou token inválido' }
      #swagger.responses[403] = { description: 'Não é GYM_LEADER, ou tentou alterar o próprio papel' }
      #swagger.responses[404] = { description: 'Treinador não encontrado' }
    */
      return trainerController.changeRole(req, res);
    },
  );

  trainerRoutes.delete(
    '/:id',
    authenticate,
    validate({ params: trainerIdParamSchema }),
    authorizeSelfOr('id', 'GYM_LEADER'),
    (req, res) => {
      /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Remove um treinador e as capturas dele (o próprio ou GYM_LEADER)'
      #swagger.security = [{ "bearerAuth": [] }]
      #swagger.responses[204] = { description: 'Removido' }
      #swagger.responses[401] = { description: 'Sem token ou token inválido' }
      #swagger.responses[403] = { description: 'Não é a sua conta' }
      #swagger.responses[404] = { description: 'Treinador não encontrado' }
    */
      return trainerController.delete(req, res);
    },
  );

  return trainerRoutes;
}
