"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makePokedexController = makePokedexController;
const SearchPokedex_1 = require("@application/use-cases/pokedex/SearchPokedex");
const pokedex_controller_1 = require("@infrastructure/http/controllers/pokedex.controller");
const PokeApiGateway_1 = require("@infrastructure/providers/PokeApiGateway");
function makePokedexController() {
    return new pokedex_controller_1.PokedexController(new SearchPokedex_1.SearchPokedexUseCase(new PokeApiGateway_1.PokeApiGateway()));
}
