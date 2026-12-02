import { TrainerPokemon } from '@domain/entities/TrainerPokemon';

export interface ITrainerPokemonRepository {
  /**
   * Coloca o Pokémon no time ativo SOMENTE se o treinador ainda tiver vaga.
   * A checagem e o insert acontecem de forma atômica (sem corrida entre requisições).
   * Retorna null quando o time já está cheio.
   */
  addToTeamIfNotFull(
    trainerId: string,
    pokemonId: number,
    maxTeamSize: number,
  ): Promise<TrainerPokemon | null>;

  findActiveByTrainer(trainerId: string): Promise<TrainerPokemon[]>;
  findById(captureId: string): Promise<TrainerPokemon | null>;
  delete(captureId: string): Promise<boolean>;
}
