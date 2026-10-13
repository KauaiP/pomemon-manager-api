"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.captureRoutes = void 0;
const express_1 = require("express");
const validate_1 = require("@infrastructure/http/middlewares/validate");
const capture_schemas_1 = require("@infrastructure/http/schemas/capture.schemas");
const makeCaptureFactory_1 = require("@main/factories/makeCaptureFactory");
// Montado no MESMO prefixo do treinador: app.use('/api/v1/trainers', captureRoutes)
const captureRoutes = (0, express_1.Router)();
exports.captureRoutes = captureRoutes;
const captureController = (0, makeCaptureFactory_1.makeCaptureController)();
captureRoutes.post('/:trainerId/captures', (0, validate_1.validate)({ params: capture_schemas_1.trainerCapturesParamSchema, body: capture_schemas_1.captureBodySchema }), (req, res) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Captura um Pokémon para o time do treinador'
      #swagger.description = 'Busca imagem, atributos e tipos na PokeAPI e salva a captura. Regra: máximo de 6 Pokémon no time ativo.'
      #swagger.requestBody = {
        required: true,
        content: { 'application/json': { schema: { $ref: '#/components/schemas/CaptureInput' } } }
      }
      #swagger.responses[201] = { description: 'Pokémon capturado' }
      #swagger.responses[400] = { description: 'Dados inválidos' }
      #swagger.responses[404] = { description: 'Treinador ou Pokémon não encontrado' }
      #swagger.responses[422] = { description: 'Time ativo já está cheio (6 Pokémon)' }
      #swagger.responses[502] = { description: 'PokeAPI indisponível' }
    */
    return captureController.capture(req, res);
});
captureRoutes.get('/:trainerId/team', (0, validate_1.validate)({ params: capture_schemas_1.trainerCapturesParamSchema }), (req, res) => {
    /*
    #swagger.tags = ['Trainers']
    #swagger.summary = 'Lista o time atual do treinador'
    #swagger.responses[200] = { description: 'Time ativo do treinador' }
    #swagger.responses[400] = { description: 'trainerId inválido' }
    #swagger.responses[404] = { description: 'Treinador não encontrado' }
  */
    return captureController.team(req, res);
});
