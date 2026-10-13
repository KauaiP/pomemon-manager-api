"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makePokemonController = makePokemonController;
const ListPokemons_1 = require("@application/use-cases/pokemon-use-cases/ListPokemons");
const CreatePokemons_1 = require("@application/use-cases/pokemon-use-cases/CreatePokemons");
const GetByIdPokemon_1 = require("@application/use-cases/pokemon-use-cases/GetByIdPokemon");
const DeletePokemon_1 = require("@application/use-cases/pokemon-use-cases/DeletePokemon");
const UpdatePokemon_1 = require("@application/use-cases/pokemon-use-cases/UpdatePokemon");
const UpdatePokemonLevel_1 = require("@application/use-cases/pokemon-use-cases/UpdatePokemonLevel");
const pokemon_controller_1 = require("@infrastructure/http/controllers/pokemon.controller");
const pgPokemon_repository_1 = require("@infrastructure/database/postgres/pgPokemon.repository");
const pokemonRepository = new pgPokemon_repository_1.PgUserRepository();
function makePokemonController() {
    const listPokemonsUseCase = new ListPokemons_1.ListPokemonsUseCase(pokemonRepository);
    const createPokemonUseCase = new CreatePokemons_1.CreatePokemonUseCase(pokemonRepository);
    const getByIdPokemonUsecase = new GetByIdPokemon_1.getByIdUseCase(pokemonRepository);
    const deletePokemon = new DeletePokemon_1.DeletePokemonUseCase(pokemonRepository);
    const updatePokemon = new UpdatePokemon_1.UpdatePokemonUseCase(pokemonRepository);
    // eslint-disable-next-line prettier/prettier
    const updatePokemonLevelUseCase = new UpdatePokemonLevel_1.UpdatePokemonLevelUseCase(pokemonRepository);
    return new pokemon_controller_1.PokemonController(listPokemonsUseCase, createPokemonUseCase, getByIdPokemonUsecase, deletePokemon, updatePokemon, updatePokemonLevelUseCase);
}
