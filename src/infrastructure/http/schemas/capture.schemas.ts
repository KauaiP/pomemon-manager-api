import { z } from 'zod';

// Nomes da PokeAPI: letras, números e hífen (ex.: pikachu, mr-mime, ho-oh)
const pokemonName = z
  .string()
  .trim()
  .min(1, 'informe o nome do Pokémon')
  .max(50)
  .regex(/^[a-zA-Z0-9-]+$/, 'use apenas letras, números e hífen');

export const pokedexSearchQuerySchema = z.object({ name: pokemonName });

export const trainerCapturesParamSchema = z.object({
  trainerId: z.string().uuid('trainerId deve ser um UUID válido'),
});

export const captureBodySchema = z.object({ pokemonName });
