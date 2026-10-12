"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeletePokemonUseCase = void 0;
const NotFoundError_1 = __importDefault(require("../../domain/errors/NotFoundError.js"));
class DeletePokemonUseCase {
    pokemonRepository;
    constructor(pokemonRepository) {
        this.pokemonRepository = pokemonRepository;
    }
    async execute(data) {
        const pokemonExists = await this.pokemonRepository.findById(data);
        if (!pokemonExists) {
            throw new NotFoundError_1.default('Pokemon com esse ID não encontrado');
        }
        return await this.pokemonRepository.delete(data);
    }
}
exports.DeletePokemonUseCase = DeletePokemonUseCase;
