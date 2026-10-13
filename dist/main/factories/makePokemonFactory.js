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
const prismaPokemonRepository_1 = require("@infrastructure/database/prismaPokemonRepository");
const PokeApiGateway_1 = require("@infrastructure/providers/PokeApiGateway");
const ImportPokemonFromPokeApi_1 = require("@application/use-cases/pokemon-use-cases/ImportPokemonFromPokeApi");
const pokemonRepository = new prismaPokemonRepository_1.PrismaPokemonRepository();
function makePokemonController() {
    const listPokemonsUseCase = new ListPokemons_1.ListPokemonsUseCase(pokemonRepository);
    const createPokemonUseCase = new CreatePokemons_1.CreatePokemonUseCase(pokemonRepository);
    const getByIdPokemonUsecase = new GetByIdPokemon_1.getByIdUseCase(pokemonRepository);
    const deletePokemon = new DeletePokemon_1.DeletePokemonUseCase(pokemonRepository);
    const updatePokemon = new UpdatePokemon_1.UpdatePokemonUseCase(pokemonRepository);
    // eslint-disable-next-line prettier/prettier
    const updatePokemonLevelUseCase = new UpdatePokemonLevel_1.UpdatePokemonLevelUseCase(pokemonRepository);
    const pokeApiGateway = new PokeApiGateway_1.PokeApiGateway();
    const importPokemonFromPokeApi = new ImportPokemonFromPokeApi_1.ImportPokemonFromPokeApiUseCase(pokemonRepository, pokeApiGateway);
    return new pokemon_controller_1.PokemonController(listPokemonsUseCase, createPokemonUseCase, getByIdPokemonUsecase, deletePokemon, updatePokemon, updatePokemonLevelUseCase, importPokemonFromPokeApi);
}
