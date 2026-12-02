import { randomUUID } from 'crypto';
import { TrainerPokemon } from '@domain/entities/TrainerPokemon';
import { ITrainerPokemonRepository } from '@domain/repositories/ITrainerPokemonRepository';
import { InMemoryPokemonRepository } from './InMemoryPokemonRepository';

export class InMemoryTrainerPokemonRepository implements ITrainerPokemonRepository {
  public items: TrainerPokemon[] = [];

  constructor(private pokemonRepository: InMemoryPokemonRepository) {
    pokemonRepository.isInUse = (pokemonId) =>
      this.items.some((c) => c.pokemon.id === pokemonId);
  }

  async addToTeamIfNotFull(
    trainerId: string,
    pokemonId: number,
    maxTeamSize: number,
  ): Promise<TrainerPokemon | null> {
    const pokemon = await this.pokemonRepository.findById(pokemonId);
    if (!pokemon) throw new Error(`Pokémon ${pokemonId} não está no catálogo`);

    // Sem nenhum await entre contar e inserir: em JavaScript esse trecho roda
    // inteiro de uma vez, então é atômico (como o FOR UPDATE do Prisma).
    const active = this.items.filter((c) => c.trainerId === trainerId && c.isActive);
    if (active.length >= maxTeamSize) return null;

    const capture: TrainerPokemon = {
      id: randomUUID(),
      trainerId,
      isActive: true,
      capturedAt: new Date(),
      pokemon,
    };
    this.items.push(capture);
    return capture;
  }

  async findActiveByTrainer(trainerId: string): Promise<TrainerPokemon[]> {
    return this.items.filter((c) => c.trainerId === trainerId && c.isActive);
  }

  async findById(captureId: string): Promise<TrainerPokemon | null> {
    return this.items.find((c) => c.id === captureId) ?? null;
  }

  async delete(captureId: string): Promise<boolean> {
    const before = this.items.length;
    this.items = this.items.filter((c) => c.id !== captureId);
    return this.items.length < before;
  }

  /** Simula o onDelete: Cascade do banco quando o treinador é apagado */
  deleteAllOfTrainer(trainerId: string): void {
    this.items = this.items.filter((c) => c.trainerId !== trainerId);
  }
}
