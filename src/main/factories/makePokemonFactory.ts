import { ListPokemonsUseCase } from '@application/use-cases/pokemon-use-cases/ListPokemons';
import { CreatePokemonUseCase } from '@application/use-cases/pokemon-use-cases/CreatePokemons';
import { getByIdUseCase } from '@application/use-cases/pokemon-use-cases/GetByIdPokemon';
import { DeletePokemonUseCase } from '@application/use-cases/pokemon-use-cases/DeletePokemon';
import { UpdatePokemonUseCase } from '@application/use-cases/pokemon-use-cases/UpdatePokemon';
import { UpdatePokemonLevelUseCase } from '@application/use-cases/pokemon-use-cases/UpdatePokemonLevel';
import { PokemonController } from '@infrastructure/http/controllers/pokemon.controller';
import { PgUserRepository } from '@infrastructure/database/postgres/pgPokemon.repository';

const pokemonRepository = new PgUserRepository();

export function makePokemonController(): PokemonController {
  const listPokemonsUseCase = new ListPokemonsUseCase(pokemonRepository);
  const createPokemonUseCase = new CreatePokemonUseCase(pokemonRepository);
  const getByIdPokemonUsecase = new getByIdUseCase(pokemonRepository);
  const deletePokemon = new DeletePokemonUseCase(pokemonRepository);
  const updatePokemon = new UpdatePokemonUseCase(pokemonRepository);
  // eslint-disable-next-line prettier/prettier
  const updatePokemonLevelUseCase = new UpdatePokemonLevelUseCase(pokemonRepository);

  return new PokemonController(
    listPokemonsUseCase,
    createPokemonUseCase,
    getByIdPokemonUsecase,
    deletePokemon,
    updatePokemon,
    updatePokemonLevelUseCase,
  );
}
