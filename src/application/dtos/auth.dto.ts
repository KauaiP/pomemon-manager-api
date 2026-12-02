import { TrainerDTO } from '@application/dtos/trainer.dto';

export interface AuthTokensDTO {
  tokenType: 'Bearer';
  accessToken: string;
  expiresIn: number; // segundos até o access token expirar
  refreshToken: string;
  refreshTokenExpiresAt: Date;
}

export interface LoginResponseDTO extends AuthTokensDTO {
  trainer: TrainerDTO;
}
