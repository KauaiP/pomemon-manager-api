import { LoginResponseDTO } from '@application/dtos/auth.dto';
import { toTrainerDTO } from '@application/dtos/trainer.dto';
import { AuthTokenService } from '@application/services/AuthTokenService';
import { UnauthorizedError } from '@domain/errors/UnauthorizedError';
import { IPasswordHasher } from '@domain/providers/IPasswordHasher';
import { ITrainerRepository } from '@domain/repositories/ITrainerRepository';

// Hash bcrypt de uma senha aleatória. Quando o e-mail não existe, comparamos
// com ele mesmo assim: a resposta demora o mesmo tempo e não revela quais
// e-mails estão cadastrados.
const DUMMY_HASH = '$2b$10$1gPfVu4kxYd/uuSlJN9BZe.TkUqiTVAQHNbC3nUR1ZAedZVzGEwFW';

const INVALID_CREDENTIALS = 'E-mail ou senha inválidos';

export class LoginUseCase {
  constructor(
    private trainerRepository: ITrainerRepository,
    private passwordHasher: IPasswordHasher,
    private authTokenService: AuthTokenService,
  ) {}

  async execute(email: string, password: string): Promise<LoginResponseDTO> {
    const trainer = await this.trainerRepository.findByEmail(email);
    const passwordOk = await this.passwordHasher.compare(
      password,
      trainer?.passwordHash ?? DUMMY_HASH,
    );

    // Mesma mensagem para e-mail inexistente e senha errada
    if (!trainer || !passwordOk) throw new UnauthorizedError(INVALID_CREDENTIALS);

    const tokens = await this.authTokenService.issue(trainer);
    return { ...tokens, trainer: toTrainerDTO(trainer) };
  }
}
