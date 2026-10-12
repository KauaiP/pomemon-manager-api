import { Trainer } from '@domain/entities/Trainer';

export interface NewTrainerData {
  name: string;
  email: string;
  city: string;
}

export interface ITrainerRepository {
  create(data: NewTrainerData): Promise<Trainer>;
  findAll(city?: string): Promise<Trainer[]>;
  findById(id: string): Promise<Trainer | null>;
  findByEmail(email: string): Promise<Trainer | null>;
  update(id: string, data: Partial<NewTrainerData>): Promise<Trainer | null>;
  delete(id: string): Promise<boolean>;
}
