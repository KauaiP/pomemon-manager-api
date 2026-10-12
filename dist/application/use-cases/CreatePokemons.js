"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreatePokemonUseCase = void 0;
const Pokemon_1 = require("../../domain/entities/Pokemon.js");
const ConflitError_1 = __importDefault(require("../../domain/errors/ConflitError.js"));
class CreatePokemonUseCase {
    pokemonReository;
    constructor(pokemonReository) {
        this.pokemonReository = pokemonReository;
    }
    async execute(data) {
        const pokemonAlreadyExists = await this.pokemonReository.findById(data.id);
        if (pokemonAlreadyExists) {
            throw new ConflitError_1.default('Pokemon com este id ja existe');
        }
        const pokemon = new Pokemon_1.Pokemon(data);
        await this.pokemonReository.create(pokemon);
        return pokemon;
    }
}
exports.CreatePokemonUseCase = CreatePokemonUseCase;
