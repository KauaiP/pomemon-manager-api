"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.captureBodySchema = exports.trainerCapturesParamSchema = exports.pokedexSearchQuerySchema = void 0;
const zod_1 = require("zod");
// Nomes da PokeAPI: letras, números e hífen (ex.: pikachu, mr-mime, ho-oh)
const pokemonName = zod_1.z
    .string()
    .trim()
    .min(1, 'informe o nome do Pokémon')
    .max(50)
    .regex(/^[a-zA-Z0-9-]+$/, 'use apenas letras, números e hífen');
exports.pokedexSearchQuerySchema = zod_1.z.object({ name: pokemonName });
exports.trainerCapturesParamSchema = zod_1.z.object({
    trainerId: zod_1.z.string().uuid('trainerId deve ser um UUID válido'),
});
exports.captureBodySchema = zod_1.z.object({ pokemonName });
