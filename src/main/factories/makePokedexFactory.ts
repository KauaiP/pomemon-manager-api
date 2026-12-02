import { SearchPokedexUseCase } from '@application/use-cases/pokedex/SearchPokedex';
import { PokedexController } from '@infrastructure/http/controllers/pokedex.controller';
import { AppContainer } from '@main/container';

export function makePokedexController(c: AppContainer): PokedexController {
  return new PokedexController(new SearchPokedexUseCase(c.pokeApiGateway));
}
