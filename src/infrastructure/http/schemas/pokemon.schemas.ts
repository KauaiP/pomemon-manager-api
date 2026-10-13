import { z } from 'zod';

const pokemonId = z
  .string()
  .trim()
  .min(1, 'id é obrigatório')
  .max(20, 'id: máximo 20 caracteres');
const level = z
  .number()
  .int('level deve ser inteiro')
  .min(1, 'level mínimo é 1')
  .max(100, 'level máximo é 100');

export const pokemonIdParamSchema = z.object({ id: pokemonId });

export const listPokemonsQuerySchema = z.object({
  type: z.string().trim().min(1).max(30).optional(),
});

export const createPokemonBodySchema = z.object({
  id: pokemonId,
  name: z.string().trim().min(1, 'name é obrigatório').max(100),
  type: z.string().trim().min(1, 'type é obrigatório').max(30),
  hp: z.number().int('hp deve ser inteiro').positive('hp deve ser maior que 0'),
  level: level.default(1),
});

export const updatePokemonBodySchema = z
  .object({
    name: z.string().trim().min(1).max(100),
    type: z.string().trim().min(1).max(30),
    hp: z.number().int().positive(),
    level,
  })
  .partial()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo: name, type, hp ou level',
  });

export const updatePokemonLevelBodySchema = z.object({ level });

// Nome ("pikachu") ou número ("25") do Pokémon na PokeAPI
export const importPokemonParamSchema = z.object({
  nameOrId: z
    .string()
    .trim()
    .min(1)
    .max(50)
    .regex(/^[a-zA-Z0-9-]+$/, 'use apenas letras, números e hífen'),
});

export type CreatePokemonInput = z.infer<typeof createPokemonBodySchema>;
export type UpdatePokemonInput = z.infer<typeof updatePokemonBodySchema>;
