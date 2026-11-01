import { z } from 'zod';

// Nomes da PokeAPI: letras, números e hífen (ex.: pikachu, mr-mime, ho-oh)
export const pokemonName = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, 'informe o nome do Pokémon')
  .max(50)
  .regex(/^[a-z0-9-]+$/, 'use apenas letras, números e hífen');

export const pokemonIdParamSchema = z.object({
  id: z.coerce
    .number()
    .int('id deve ser inteiro')
    .positive('id deve ser maior que 0'),
});

export const listPokemonsQuerySchema = z.object({
  type: z.string().trim().min(1).max(30).optional(),
});

// Nome ("pikachu") ou número ("25") do Pokémon na PokeAPI
export const importPokemonParamSchema = z.object({ nameOrId: pokemonName });

export const pokedexSearchQuerySchema = z.object({ name: pokemonName });
