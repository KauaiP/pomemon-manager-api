import { z } from 'zod';
import { pokemonName } from './pokemon.schemas';

export const catchBodySchema = z.object({ pokemonName });

export const captureIdParamSchema = z.object({
  captureId: z.string().uuid('captureId deve ser um UUID válido'),
});
