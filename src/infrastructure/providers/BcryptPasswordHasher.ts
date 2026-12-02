import bcrypt from 'bcryptjs';
import { IPasswordHasher } from '@domain/providers/IPasswordHasher';

// Custo 10 = 2^10 rodadas. Cada tentativa leva dezenas de ms: rápido para
// um login, lento demais para testar milhões de senhas.
const SALT_ROUNDS = 10;

export class BcryptPasswordHasher implements IPasswordHasher {
  hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, SALT_ROUNDS); // o salt aleatório fica dentro do hash
  }

  compare(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash);
  }
}
