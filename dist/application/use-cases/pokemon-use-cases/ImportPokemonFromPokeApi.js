"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImportPokemonFromPokeApiUseCase = void 0;
const Pokemon_1 = require("@domain/entities/Pokemon");
const ConflitError_1 = __importDefault(require("@domain/errors/ConflitError"));
const app_error_1 = require("@domain/errors/app-error");
const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);
class ImportPokemonFromPokeApiUseCase {
    pokemonRepository;
    pokeApiGateway;
    constructor(pokemonRepository, pokeApiGateway) {
        this.pokemonRepository = pokemonRepository;
        this.pokeApiGateway = pokeApiGateway;
    }
    async execute(nameOrId) {
        const external = await this.pokeApiGateway.getPokemon(nameOrId);
        if (!external) {
            throw new app_error_1.AppError('Pokémon não encontrado na PokeAPI', 404);
        }
        const id = String(external.id);
        if (await this.pokemonRepository.findById(id)) {
            throw new ConflitError_1.default('Pokemon com este id ja existe');
        }
        const pokemon = new Pokemon_1.Pokemon({
            id,
            name: capitalize(external.name),
            type: capitalize(external.types[0] ?? 'normal'),
            hp: external.hp,
            level: 1,
        });
        return this.pokemonRepository.create(pokemon);
    }
}
exports.ImportPokemonFromPokeApiUseCase = ImportPokemonFromPokeApiUseCase;
