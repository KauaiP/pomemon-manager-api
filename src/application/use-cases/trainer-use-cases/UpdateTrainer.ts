import { Trainer } from '@domain/entities/Trainer';
import ConflitError from '@domain/errors/ConflitError';
import NotFoundError from '@domain/errors/NotFoundError';
import ValidationError from '@domain/errors/ValidationError';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

export interface UpdateTrainerDTO {
  id: string;
  name?: string;
  email?: string;
  city?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class UpdateTrainerUseCase {
  constructor(private trainerRepository: ITrainerRepository) {}

  async execute({ id, ...fields }: UpdateTrainerDTO): Promise<Trainer> {
    const data: { name?: string; email?: string; city?: string } = {};

    if (fields.name !== undefined) {
      const name = fields.name.trim();
      if (!name || name.length > 150)
        throw new ValidationError('Nome inválido');
      data.name = name;
    }
    if (fields.email !== undefined) {
      const email = fields.email.trim().toLowerCase();
      if (!EMAIL_REGEX.test(email) || email.length > 255) {
        throw new ValidationError('E-mail inválido');
      }
      const other = await this.trainerRepository.findByEmail(email);
      if (other && other.id !== id) {
        throw new ConflitError('Já existe um treinador com esse e-mail');
      }
      data.email = email;
    }
    if (fields.city !== undefined) {
      const city = fields.city.trim();
      if (!city || city.length > 100)
        throw new ValidationError('Cidade inválida');
      data.city = city;
    }

    if (Object.keys(data).length === 0) {
      throw new ValidationError(
        'Informe ao menos um campo: name, email ou city',
      );
    }

    const updated = await this.trainerRepository.update(id, data);
    if (!updated) throw new NotFoundError('Treinador não encontrado');
    return updated;
  }
}
