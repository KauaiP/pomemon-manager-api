"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListPokemonsUseCase = void 0;
class ListPokemonsUseCase {
    pokemonRepository;
    constructor(pokemonRepository) {
        this.pokemonRepository = pokemonRepository;
    }
    async execute() {
        return await this.pokemonRepository.findAll();
    }
}
exports.ListPokemonsUseCase = ListPokemonsUseCase;
