import { Router } from 'express';
import { validate } from '@infrastructure/http/middlewares/validate';
import {
  captureBodySchema,
  trainerCapturesParamSchema,
} from '@infrastructure/http/schemas/capture.schemas';
import { makeCaptureController } from '@main/factories/makeCaptureFactory';

// Montado no MESMO prefixo do treinador: app.use('/api/v1/trainers', captureRoutes)
const captureRoutes = Router();
const captureController = makeCaptureController();

captureRoutes.post(
  '/:trainerId/captures',
  validate({ params: trainerCapturesParamSchema, body: captureBodySchema }),
  (req, res) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Captura um Pokémon para o time do treinador'
      #swagger.description = 'Usa o Pokémon do catálogo; se ele ainda não estiver lá, busca na PokéAPI e salva. Regra: máximo de 6 Pokémon no time ativo.'
      #swagger.requestBody = {
        required: true,
        content: { 'application/json': { schema: { $ref: '#/components/schemas/CaptureInput' } } }
      }
      #swagger.responses[201] = { description: 'Pokémon capturado' }
      #swagger.responses[400] = { description: 'Dados inválidos' }
      #swagger.responses[404] = { description: 'Treinador ou Pokémon não encontrado' }
      #swagger.responses[422] = { description: 'Time ativo já está cheio (6 Pokémon)' }
      #swagger.responses[502] = { description: 'PokéAPI indisponível' }
    */
    return captureController.capture(req, res);
  },
);

captureRoutes.get(
  '/:trainerId/team',
  validate({ params: trainerCapturesParamSchema }),
  (req, res) => {
    /*
      #swagger.tags = ['Trainers']
      #swagger.summary = 'Lista o time atual do treinador'
      #swagger.responses[200] = { description: 'Time ativo do treinador' }
      #swagger.responses[400] = { description: 'trainerId inválido' }
      #swagger.responses[404] = { description: 'Treinador não encontrado' }
    */
    return captureController.team(req, res);
  },
);

export { captureRoutes };
