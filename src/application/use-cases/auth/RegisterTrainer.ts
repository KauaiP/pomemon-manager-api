import { Trainer } from '@domain/entities/Trainer';
import { ConflictError } from '@domain/errors/ConflictError';
import { IPasswordHasher } from '@domain/providers/IPasswordHasher';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

export interface RegisterTrainerInput {
  name: string;
  email: string;
  city: string;
  password: string;
}

// Todo cadastro nasce como TRAINER: o papel nunca vem do body.
export class RegisterTrainerUseCase {
  constructor(
    private trainerRepository: ITrainerRepository,
    private passwordHasher: IPasswordHasher,
  ) {}

  async execute({ password, ...data }: RegisterTrainerInput): Promise<Trainer> {
    if (await this.trainerRepository.findByEmail(data.email)) {
      throw new ConflictError('Já existe um treinador com esse e-mail');
    }

    const passwordHash = await this.passwordHasher.hash(password);
    return this.trainerRepository.create({ ...data, passwordHash });
  }
}
