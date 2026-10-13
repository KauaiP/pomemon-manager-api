"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trainerRoutes = void 0;
const express_1 = require("express");
const makeTrainerFactory_1 = require("@main/factories/makeTrainerFactory");
const validate_1 = require("@infrastructure/http/middlewares/validate");
const trainer_schemas_1 = require("@infrastructure/http/schemas/trainer.schemas");
const trainerRoutes = (0, express_1.Router)();
exports.trainerRoutes = trainerRoutes;
const trainerController = (0, makeTrainerFactory_1.makeTrainerController)();
trainerRoutes.get('/', (0, validate_1.validate)({ query: trainer_schemas_1.listTrainersQuerySchema }), (req, res) => {
    /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Lista os treinadores'
    #swagger.description = 'Retorna todos os treinadores, com filtro opcional por cidade.'
    #swagger.parameters['city'] = { in: 'query', description: 'Filtra por cidade', required: false, type: 'string' }
    #swagger.responses[200] = { description: 'Lista de treinadores' }
  */
    return trainerController.list(req, res);
});
trainerRoutes.get('/:id', (0, validate_1.validate)({ params: trainer_schemas_1.trainerIdParamSchema }), (req, res) => {
    /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Busca um treinador pelo ID (UUID)'
    #swagger.responses[200] = { description: 'Treinador encontrado' }
    #swagger.responses[400] = { description: 'ID inválido' }
    #swagger.responses[404] = { description: 'Treinador não encontrado' }
  */
    return trainerController.getById(req, res);
});
trainerRoutes.post('/', (0, validate_1.validate)({ body: trainer_schemas_1.createTrainerBodySchema }), (req, res) => {
    /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Cadastra um novo treinador'
    #swagger.requestBody = {
      required: true,
      content: { 'application/json': { schema: { $ref: '#/components/schemas/TrainerInput' } } }
    }
    #swagger.responses[201] = { description: 'Treinador criado' }
    #swagger.responses[400] = { description: 'Dados inválidos' }
    #swagger.responses[409] = { description: 'E-mail já cadastrado' }
  */
    return trainerController.create(req, res);
});
trainerRoutes.put('/:id', (0, validate_1.validate)({ params: trainer_schemas_1.trainerIdParamSchema, body: trainer_schemas_1.updateTrainerBodySchema }), (req, res) => {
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
});
trainerRoutes.delete('/:id', (req, res) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Remove um treinador'
      #swagger.responses[204] = { description: 'Removido com sucesso' }
      #swagger.responses[400] = { description: 'ID inválido' }
      #swagger.responses[404] = { description: 'Treinador não encontrado' }
    */
    return trainerController.delete(req, res);
});
