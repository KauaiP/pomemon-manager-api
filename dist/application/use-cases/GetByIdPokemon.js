"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getByIdUseCase = void 0;
const NotFoundError_1 = __importDefault(require("../../domain/errors/NotFoundError.js"));
class getByIdUseCase {
    pokemonRepository;
    constructor(pokemonRepository) {
        this.pokemonRepository = pokemonRepository;
    }
    async execute(data) {
        const findPokemon = await this.pokemonRepository.findById(data);
        if (!findPokemon) {
            throw new NotFoundError_1.default('Pokemon com esse ID não encontrado na base de dados');
        }
        return findPokemon;
    }
}
exports.getByIdUseCase = getByIdUseCase;
