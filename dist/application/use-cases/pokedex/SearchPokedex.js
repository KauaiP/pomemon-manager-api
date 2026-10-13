"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchPokedexUseCase = void 0;
const app_error_1 = require("@domain/errors/app-error");
class SearchPokedexUseCase {
    pokeApiGateway;
    constructor(pokeApiGateway) {
        this.pokeApiGateway = pokeApiGateway;
    }
    async execute(name) {
        const pokemon = await this.pokeApiGateway.getPokemon(name);
        if (!pokemon) {
            throw new app_error_1.AppError('Pokémon não encontrado na PokeAPI', 404);
        }
        return {
            id: pokemon.id,
            name: pokemon.name,
            types: pokemon.types,
            image: pokemon.imageUrl,
            height: pokemon.height,
            weight: pokemon.weight,
            stats: pokemon.stats,
        };
    }
}
exports.SearchPokedexUseCase = SearchPokedexUseCase;
