import { Router } from 'express';
import { makeTrainerController } from '@main/factories/makeTrainerFactory';
import { validate } from '@infrastructure/http/middlewares/validate';
import {
  trainerIdParamSchema,
  listTrainersQuerySchema,
  createTrainerBodySchema,
  updateTrainerBodySchema,
} from '@infrastructure/http/schemas/trainer.schemas';

const trainerRoutes = Router();
const trainerController = makeTrainerController();

trainerRoutes.get('/', validate({ query: listTrainersQuerySchema }), (req, res) => {
  /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Lista os treinadores'
    #swagger.parameters['city'] = { in: 'query', description: 'Filtra por cidade', required: false, type: 'string' }
    #swagger.responses[200] = { description: 'Lista de treinadores' }
  */
  return trainerController.list(req, res);
});

trainerRoutes.get('/:id', validate({ params: trainerIdParamSchema }), (req, res) => {
  /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Busca um treinador pelo ID (UUID)'
    #swagger.responses[200] = { description: 'Treinador encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Trainer' } } } }
    #swagger.responses[400] = { description: 'ID inválido' }
    #swagger.responses[404] = { description: 'Treinador não encontrado' }
  */
  return trainerController.getById(req, res);
});

trainerRoutes.post('/', validate({ body: createTrainerBodySchema }), (req, res) => {
  /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Cadastra um novo treinador'
    #swagger.requestBody = {
      required: true,
      content: { 'application/json': { schema: { $ref: '#/components/schemas/TrainerInput' } } }
    }
    #swagger.responses[201] = { description: 'Treinador criado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Trainer' } } } }
    #swagger.responses[400] = { description: 'Dados inválidos' }
    #swagger.responses[409] = { description: 'E-mail já cadastrado' }
  */
  return trainerController.create(req, res);
});

trainerRoutes.put(
  '/:id',
  validate({ params: trainerIdParamSchema, body: updateTrainerBodySchema }),
  (req, res) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Atualiza dados de um treinador (parcial)'
      #swagger.requestBody = {
        required: true,
        content: { 'application/json': { schema: { $ref: '#/components/schemas/TrainerUpdate' } } }
      }
      #swagger.responses[200] = { description: 'Treinador atualizado' }
      #swagger.responses[400] = { description: 'Dados inválidos' }
      #swagger.responses[404] = { description: 'Treinador não encontrado' }
      #swagger.responses[409] = { description: 'E-mail já cadastrado' }
    */
    return trainerController.update(req, res);
  },
);

trainerRoutes.delete('/:id', validate({ params: trainerIdParamSchema }), (req, res) => {
  /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Remove um treinador (e as capturas dele)'
    #swagger.responses[204] = { description: 'Removido com sucesso' }
    #swagger.responses[400] = { description: 'ID inválido' }
    #swagger.responses[404] = { description: 'Treinador não encontrado' }
  */
  return trainerController.delete(req, res);
});

export { trainerRoutes };
