import { Pokemon } from '@domain/entities/Pokemon';

// Relação treinador <-> Pokémon: uma captura.
export interface TrainerPokemon {
  id: string;
  trainerId: string;
  isActive: boolean; // true = está no time ativo (conta para o limite de 6)
  capturedAt: Date;
  pokemon: Pokemon;
}
