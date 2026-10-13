import { SearchPokedexUseCase } from '@application/use-cases/pokedex/SearchPokedex';
import { PokedexController } from '@infrastructure/http/controllers/pokedex.controller';
import { PokeApiGateway } from '@infrastructure/providers/PokeApiGateway';

export function makePokedexController(): PokedexController {
  return new PokedexController(new SearchPokedexUseCase(new PokeApiGateway()));
}
