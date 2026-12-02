import { AppContainer } from '@main/container';
import { FakePokeApiGateway } from '@infrastructure/providers/FakePokeApiGateway';
import { InMemoryPokemonRepository } from '@infrastructure/database/in-memory/InMemoryPokemonRepository';
import { InMemoryRefreshTokenRepository } from '@infrastructure/database/in-memory/InMemoryRefreshTokenRepository';
import { InMemoryTrainerPokemonRepository } from '@infrastructure/database/in-memory/InMemoryTrainerPokemonRepository';
import { InMemoryTrainerRepository } from '@infrastructure/database/in-memory/InMemoryTrainerRepository';
import { BcryptPasswordHasher } from '@infrastructure/providers/BcryptPasswordHasher';
import { JwtTokenProvider } from '@infrastructure/providers/JwtTokenProvider';

// Testes: tudo em memória e uma PokéAPI falsa (sem banco e sem internet)
export const makeInMemoryContainer = () => {
  const pokemonRepository = new InMemoryPokemonRepository();
  const trainerPokemonRepository = new InMemoryTrainerPokemonRepository(
    pokemonRepository,
  );
  const trainerRepository = new InMemoryTrainerRepository(trainerPokemonRepository);

  return {
    trainerRepository,
    pokemonRepository,
    trainerPokemonRepository,
    refreshTokenRepository: new InMemoryRefreshTokenRepository(),
    pokeApiGateway: new FakePokeApiGateway(),
    passwordHasher: new BcryptPasswordHasher(),
    tokenProvider: new JwtTokenProvider(),
  } satisfies AppContainer;
};

export type InMemoryContainer = ReturnType<typeof makeInMemoryContainer>;
