import { ListPokemonsUseCase } from '@application/use-cases/pokemon/ListPokemons';
import { GetPokemonByIdUseCase } from '@application/use-cases/pokemon/GetPokemonById';
import { ImportPokemonUseCase } from '@application/use-cases/pokemon/ImportPokemon';
import { DeletePokemonUseCase } from '@application/use-cases/pokemon/DeletePokemon';
import { PrismaPokemonRepository } from '@infrastructure/database/prismaPokemonRepository';
import { PokemonController } from '@infrastructure/http/controllers/pokemon.controller';
import { PokeApiGateway } from '@infrastructure/providers/PokeApiGateway';

export function makePokemonController(): PokemonController {
  const pokemonRepository = new PrismaPokemonRepository();

  return new PokemonController(
    new ListPokemonsUseCase(pokemonRepository),
    new GetPokemonByIdUseCase(pokemonRepository),
    new ImportPokemonUseCase(pokemonRepository, new PokeApiGateway()),
    new DeletePokemonUseCase(pokemonRepository),
  );
}
