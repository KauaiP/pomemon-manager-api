"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makePokemonController = makePokemonController;
const ListPokemons_1 = require("../../application/use-cases/ListPokemons.js");
const CreatePokemons_1 = require("../../application/use-cases/CreatePokemons.js");
const GetByIdPokemon_1 = require("../../application/use-cases/GetByIdPokemon.js");
const DeletePokemon_1 = require("../../application/use-cases/DeletePokemon.js");
const UpdatePokemon_1 = require("../../application/use-cases/UpdatePokemon.js");
const pokemon_controller_1 = require("../../infrastructure/http/controllers/pokemon.controller.js");
const InMemoryPokemonRepository_1 = require("../../infrastructure/database/InMemoryPokemonRepository.js");
const pokemonRepository = new InMemoryPokemonRepository_1.InMemoryPokemonRepository();
function makePokemonController() {
    const listPokemonsUseCase = new ListPokemons_1.ListPokemonsUseCase(pokemonRepository);
    const createPokemonUseCase = new CreatePokemons_1.CreatePokemonUseCase(pokemonRepository);
    const getByIdPokemonUsecase = new GetByIdPokemon_1.getByIdUseCase(pokemonRepository);
    const deletePokemon = new DeletePokemon_1.DeletePokemonUseCase(pokemonRepository);
    const updatePokemon = new UpdatePokemon_1.UpdatePokemonUseCase(pokemonRepository);
    return new pokemon_controller_1.PokemonController(listPokemonsUseCase, createPokemonUseCase, getByIdPokemonUsecase, deletePokemon, updatePokemon);
}
