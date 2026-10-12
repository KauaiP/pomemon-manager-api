"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePokemonUseCase = void 0;
const NotFoundError_1 = __importDefault(require("../../domain/errors/NotFoundError.js"));
class UpdatePokemonUseCase {
    pokemonRepository;
    constructor(pokemonRepository) {
        this.pokemonRepository = pokemonRepository;
    }
    async execute({ id, data }) {
        const pokemonExists = await this.pokemonRepository.findById(id);
        if (!pokemonExists) {
            throw new NotFoundError_1.default('Pokemon com esse ID não encontrado');
        }
        const updatedPokemon = await this.pokemonRepository.update(id, data);
        if (!updatedPokemon) {
            throw new Error('Erro ao atualizar o Pokémon');
        }
        return updatedPokemon;
    }
}
exports.UpdatePokemonUseCase = UpdatePokemonUseCase;
