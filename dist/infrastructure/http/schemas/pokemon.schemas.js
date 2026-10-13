"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.importPokemonParamSchema = exports.updatePokemonLevelBodySchema = exports.updatePokemonBodySchema = exports.createPokemonBodySchema = exports.listPokemonsQuerySchema = exports.pokemonIdParamSchema = void 0;
const zod_1 = require("zod");
const pokemonId = zod_1.z
    .string()
    .trim()
    .min(1, 'id é obrigatório')
    .max(20, 'id: máximo 20 caracteres');
const level = zod_1.z
    .number()
    .int('level deve ser inteiro')
    .min(1, 'level mínimo é 1')
    .max(100, 'level máximo é 100');
exports.pokemonIdParamSchema = zod_1.z.object({ id: pokemonId });
exports.listPokemonsQuerySchema = zod_1.z.object({
    type: zod_1.z.string().trim().min(1).max(30).optional(),
});
exports.createPokemonBodySchema = zod_1.z.object({
    id: pokemonId,
    name: zod_1.z.string().trim().min(1, 'name é obrigatório').max(100),
    type: zod_1.z.string().trim().min(1, 'type é obrigatório').max(30),
    hp: zod_1.z.number().int('hp deve ser inteiro').positive('hp deve ser maior que 0'),
    level: level.default(1),
});
exports.updatePokemonBodySchema = zod_1.z
    .object({
    name: zod_1.z.string().trim().min(1).max(100),
    type: zod_1.z.string().trim().min(1).max(30),
    hp: zod_1.z.number().int().positive(),
    level,
})
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
    message: 'Informe ao menos um campo: name, type, hp ou level',
});
exports.updatePokemonLevelBodySchema = zod_1.z.object({ level });
// Nome ("pikachu") ou número ("25") do Pokémon na PokeAPI
exports.importPokemonParamSchema = zod_1.z.object({
    nameOrId: zod_1.z
        .string()
        .trim()
        .min(1)
        .max(50)
        .regex(/^[a-zA-Z0-9-]+$/, 'use apenas letras, números e hífen'),
});
