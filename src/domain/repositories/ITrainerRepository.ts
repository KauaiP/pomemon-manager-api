import { Role } from '@domain/entities/Role';
import { Trainer } from '@domain/entities/Trainer';

export interface NewTrainerData {
  name: string;
  email: string;
  city: string;
  passwordHash: string;
}

export type UpdateTrainerData = Partial<Pick<NewTrainerData, 'name' | 'email' | 'city'>>;

export interface ITrainerRepository {
  create(data: NewTrainerData): Promise<Trainer>;
  findAll(city?: string): Promise<Trainer[]>;
  findById(id: string): Promise<Trainer | null>;
  findByEmail(email: string): Promise<Trainer | null>;
  update(id: string, data: UpdateTrainerData): Promise<Trainer | null>;
  updateRole(id: string, role: Role): Promise<Trainer | null>;
  delete(id: string): Promise<boolean>;
}
