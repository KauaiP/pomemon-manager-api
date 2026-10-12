import { Trainer } from '@domain/entities/Trainer';
import ValidationError from '@domain/errors/ValidationError';
import ConflitError from '@domain/errors/ConflitError';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

export interface CreateTrainerDTO {
  name: string;
  email: string;
  city: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class CreateTrainerUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute(data: CreateTrainerDTO): Promise<Trainer> {
    const name = data.name?.trim();
    const email = data.email?.trim().toLowerCase();
    const city = data.city?.trim();

    if (!name || name.length > 150) {
      throw new ValidationError('Nome é obrigatório (máx. 150 caracteres)');
    }
    if (!email || email.length > 255 || !EMAIL_REGEX.test(email)) {
      throw new ValidationError('E-mail inválido');
    }
    if (!city || city.length > 100) {
      throw new ValidationError('Cidade é obrigatória (máx. 100 caracteres)');
    }

    const existing = await this.trainerRepository.findByEmail(email);
    if (existing) {
      throw new ConflitError('Já existe um treinador com esse e-mail');
    }

    return this.trainerRepository.create({ name, email, city });
  }
}
