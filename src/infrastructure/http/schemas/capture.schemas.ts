import { z } from 'zod';
import { pokemonName } from './pokemon.schemas';

export const trainerCapturesParamSchema = z.object({
  trainerId: z.string().uuid('trainerId deve ser um UUID válido'),
});

export const captureBodySchema = z.object({ pokemonName });
