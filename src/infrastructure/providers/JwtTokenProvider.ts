import { createHash, randomBytes } from 'crypto';
import jwt from 'jsonwebtoken';
import { ROLES, Role } from '@domain/entities/Role';
import { UnauthorizedError } from '@domain/errors/UnauthorizedError';
import {
  AccessTokenPayload,
  GeneratedRefreshToken,
  ITokenProvider,
} from '@domain/providers/ITokenProvider';
import { env } from '@main/config/env';

const ALGORITHM = 'HS256';
const ISSUER = 'pokemon-manager-api';

export class JwtTokenProvider implements ITokenProvider {
  readonly accessTokenTtlSeconds = env.ACCESS_TOKEN_TTL_MINUTES * 60;

  signAccessToken({ sub, role }: AccessTokenPayload): string {
    return jwt.sign({ role }, env.JWT_SECRET, {
      algorithm: ALGORITHM,
      subject: sub,
      issuer: ISSUER,
      expiresIn: this.accessTokenTtlSeconds,
    });
  }

  verifyAccessToken(token: string): AccessTokenPayload {
    let decoded: string | jwt.JwtPayload;
    try {
      // algorithms fixo: impede tokens forjados com "alg: none" ou outro algoritmo
      decoded = jwt.verify(token, env.JWT_SECRET, {
        algorithms: [ALGORITHM],
        issuer: ISSUER,
      });
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        throw new UnauthorizedError('Token expirado. Use o refresh token para renovar');
      }
      throw new UnauthorizedError('Token inválido');
    }

    const role = typeof decoded === 'object' ? decoded.role : undefined;
    if (
      typeof decoded !== 'object' ||
      typeof decoded.sub !== 'string' ||
      !ROLES.includes(role)
    ) {
      throw new UnauthorizedError('Token inválido');
    }

    return { sub: decoded.sub, role: role as Role };
  }

  generateRefreshToken(): GeneratedRefreshToken {
    // 48 bytes aleatórios: impossível de adivinhar. Não é JWT: é só uma chave
    // que o servidor procura no banco, então pode ser revogada.
    const token = randomBytes(48).toString('base64url');
    const expiresAt = new Date(
      Date.now() + env.REFRESH_TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000,
    );
    return { token, tokenHash: this.hashRefreshToken(token), expiresAt };
  }

  hashRefreshToken(token: string): string {
    // SHA-256 basta aqui: o token já é aleatório e longo (bcrypt é para senhas)
    return createHash('sha256').update(token).digest('hex');
  }
}
