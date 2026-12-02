import { randomUUID } from 'crypto';
import { Role } from '@domain/entities/Role';
import { Trainer, TrainerProps } from '@domain/entities/Trainer';
import { ConflictError } from '@domain/errors/ConflictError';
import {
  ITrainerRepository,
  NewTrainerData,
  UpdateTrainerData,
} from '@domain/repositories/ITrainerRepository';
import { InMemoryTrainerPokemonRepository } from './InMemoryTrainerPokemonRepository';

export class InMemoryTrainerRepository implements ITrainerRepository {
  public items: TrainerProps[] = [];

  constructor(private trainerPokemonRepository?: InMemoryTrainerPokemonRepository) {}

  async create(data: NewTrainerData): Promise<Trainer> {
    // Mesma regra do índice UNIQUE do banco
    if (this.items.some((t) => t.email === data.email)) {
      throw new ConflictError('Já existe um treinador com esse e-mail');
    }
    const props: TrainerProps = {
      id: randomUUID(),
      ...data,
      role: 'TRAINER',
      createdAt: new Date(),
    };
    this.items.push(props);
    return new Trainer({ ...props });
  }

  async findAll(city?: string): Promise<Trainer[]> {
    return this.items
      .filter((t) => !city || t.city.toLowerCase() === city.toLowerCase())
      .map((t) => new Trainer({ ...t }));
  }

  async findById(id: string): Promise<Trainer | null> {
    const found = this.items.find((t) => t.id === id);
    return found ? new Trainer({ ...found }) : null;
  }

  async findByEmail(email: string): Promise<Trainer | null> {
    const found = this.items.find((t) => t.email === email);
    return found ? new Trainer({ ...found }) : null;
  }

  async update(id: string, data: UpdateTrainerData): Promise<Trainer | null> {
    const found = this.items.find((t) => t.id === id);
    if (!found) return null;
    Object.assign(found, data);
    return new Trainer({ ...found });
  }

  async updateRole(id: string, role: Role): Promise<Trainer | null> {
    const found = this.items.find((t) => t.id === id);
    if (!found) return null;
    found.role = role;
    return new Trainer({ ...found });
  }

  async delete(id: string): Promise<boolean> {
    const before = this.items.length;
    this.items = this.items.filter((t) => t.id !== id);
    this.trainerPokemonRepository?.deleteAllOfTrainer(id);
    return this.items.length < before;
  }
}
