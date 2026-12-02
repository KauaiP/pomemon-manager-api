import { ListPokemonsUseCase } from '@application/use-cases/pokemon/ListPokemons';
import { GetPokemonByIdUseCase } from '@application/use-cases/pokemon/GetPokemonById';
import { ImportPokemonUseCase } from '@application/use-cases/pokemon/ImportPokemon';
import { DeletePokemonUseCase } from '@application/use-cases/pokemon/DeletePokemon';
import { PokemonController } from '@infrastructure/http/controllers/pokemon.controller';
import { AppContainer } from '@main/container';

export function makePokemonController(c: AppContainer): PokemonController {
  return new PokemonController(
    new ListPokemonsUseCase(c.pokemonRepository),
    new GetPokemonByIdUseCase(c.pokemonRepository),
    new ImportPokemonUseCase(c.pokemonRepository, c.pokeApiGateway),
    new DeletePokemonUseCase(c.pokemonRepository),
  );
}
