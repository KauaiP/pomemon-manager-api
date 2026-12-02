import { AppContainer } from '@main/container';
import { PrismaPokemonRepository } from '@infrastructure/database/prismaPokemonRepository';
import { PrismaRefreshTokenRepository } from '@infrastructure/database/prismaRefreshTokenRepository';
import { PrismaTrainerPokemonRepository } from '@infrastructure/database/prismaTrainerPokemonRepository';
import { PrismaTrainerRepository } from '@infrastructure/database/prismaTrainerRepository';
import { BcryptPasswordHasher } from '@infrastructure/providers/BcryptPasswordHasher';
import { JwtTokenProvider } from '@infrastructure/providers/JwtTokenProvider';
import { PokeApiGateway } from '@infrastructure/providers/PokeApiGateway';

// Produção: PostgreSQL (Prisma) + PokéAPI real
export const makePrismaContainer = (): AppContainer => ({
  trainerRepository: new PrismaTrainerRepository(),
  pokemonRepository: new PrismaPokemonRepository(),
  trainerPokemonRepository: new PrismaTrainerPokemonRepository(),
  refreshTokenRepository: new PrismaRefreshTokenRepository(),
  pokeApiGateway: new PokeApiGateway(),
  passwordHasher: new BcryptPasswordHasher(),
  tokenProvider: new JwtTokenProvider(),
});
