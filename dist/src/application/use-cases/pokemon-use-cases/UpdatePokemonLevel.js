"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdatePokemonLevelUseCase = void 0;
const NotFoundError_1 = __importDefault(require("@domain/errors/NotFoundError"));
class UpdatePokemonLevelUseCase {
    pokemonRepository;
    constructor(pokemonRepository) {
        this.pokemonRepository = pokemonRepository;
    }
    async execute({ id, level }) {
        const pokemonExists = await this.pokemonRepository.findById(id);
        if (!pokemonExists) {
            throw new NotFoundError_1.default('Pokemon com esse ID não encontrado');
        }
        await this.pokemonRepository.updateLevel(id, level);
    }
}
exports.UpdatePokemonLevelUseCase = UpdatePokemonLevelUseCase;
