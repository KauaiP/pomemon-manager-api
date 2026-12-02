import { Role } from '@domain/entities/Role';

export interface AccessTokenPayload {
  sub: string; // id do treinador
  role: Role;
}

export interface GeneratedRefreshToken {
  token: string; // vai para o cliente
  tokenHash: string; // vai para o banco
  expiresAt: Date;
}

export interface ITokenProvider {
  readonly accessTokenTtlSeconds: number;
  signAccessToken(payload: AccessTokenPayload): string;
  /** Lança UnauthorizedError se o token for inválido ou estiver expirado. */
  verifyAccessToken(token: string): AccessTokenPayload;
  generateRefreshToken(): GeneratedRefreshToken;
  hashRefreshToken(token: string): string;
}
