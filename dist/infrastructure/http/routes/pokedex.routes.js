"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pokedexRoutes = void 0;
const express_1 = require("express");
const validate_1 = require("@infrastructure/http/middlewares/validate");
const capture_schemas_1 = require("@infrastructure/http/schemas/capture.schemas");
const makePokedexFactory_1 = require("@main/factories/makePokedexFactory");
const pokedexRoutes = (0, express_1.Router)();
exports.pokedexRoutes = pokedexRoutes;
const pokedexController = (0, makePokedexFactory_1.makePokedexController)();
pokedexRoutes.get('/search', (0, validate_1.validate)({ query: capture_schemas_1.pokedexSearchQuerySchema }), (req, res) => {
    /*
    #swagger.tags = ['Pokedex']
    #swagger.summary = 'Consulta um Pokémon direto na PokeAPI'
    #swagger.description = 'Busca por nome (ex.: pikachu) e devolve o DTO formatado: id, nome, tipos, imagem e atributos base.'
    #swagger.parameters['name'] = { in: 'query', description: 'Nome do Pokémon', required: true, type: 'string', example: 'pikachu' }
    #swagger.responses[200] = { description: 'Pokémon encontrado' }
    #swagger.responses[400] = { description: 'Parâmetro inválido' }
    #swagger.responses[404] = { description: 'Não existe na PokeAPI' }
    #swagger.responses[502] = { description: 'PokeAPI indisponível' }
  */
    return pokedexController.search(req, res);
});
