"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.trainerRoutes = void 0;
const express_1 = require("express");
const makeTrainerFactory_1 = require("@main/factories/makeTrainerFactory");
const trainerRoutes = (0, express_1.Router)();
exports.trainerRoutes = trainerRoutes;
const trainerController = (0, makeTrainerFactory_1.makeTrainerController)();
trainerRoutes.get('/', (req, res) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Lista os treinadores'
      #swagger.description = 'Retorna todos os treinadores, com filtro opcional por cidade.'
      #swagger.parameters['city'] = { in: 'query', description: 'Filtra por cidade', required: false, type: 'string' }
      #swagger.responses[200] = { description: 'Lista de treinadores' }
    */
    return trainerController.list(req, res);
});
trainerRoutes.get('/:id', (req, res) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Busca um treinador pelo ID (UUID)'
      #swagger.responses[200] = { description: 'Treinador encontrado' }
      #swagger.responses[400] = { description: 'ID inválido' }
      #swagger.responses[404] = { description: 'Treinador não encontrado' }
    */
    return trainerController.getById(req, res);
});
trainerRoutes.post('/', (req, res) => {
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
trainerRoutes.put('/:id', (req, res) => {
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
