import { IPokeApiGateway } from '@domain/gateways/IPokeApiGateway';
import { IPasswordHasher } from '@domain/providers/IPasswordHasher';
import { ITokenProvider } from '@domain/providers/ITokenProvider';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';
import { IRefreshTokenRepository } from '@domain/repositories/IRefreshTokenRepository';
import { ITrainerPokemonRepository } from '@domain/repositories/ITrainerPokemonRepository';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

// Todas as dependências "de fora" da aplicação. Produção recebe as versões com
// Prisma e PokéAPI real; os testes recebem as versões em memória.
export interface AppContainer {
  trainerRepository: ITrainerRepository;
  pokemonRepository: IPokemonRepository;
  trainerPokemonRepository: ITrainerPokemonRepository;
  refreshTokenRepository: IRefreshTokenRepository;
  pokeApiGateway: IPokeApiGateway;
  passwordHasher: IPasswordHasher;
  tokenProvider: ITokenProvider;
}
