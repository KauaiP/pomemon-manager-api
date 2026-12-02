import { Role } from '@domain/entities/Role';

export interface TrainerProps {
  id: string;
  name: string;
  email: string;
  city: string;
  passwordHash: string;
  role: Role;
  createdAt: Date;
}

export class Trainer {
  constructor(private readonly props: TrainerProps) {}

  get id(): string {
    return this.props.id;
  }
  get name(): string {
    return this.props.name;
  }
  get email(): string {
    return this.props.email;
  }
  get city(): string {
    return this.props.city;
  }
  get passwordHash(): string {
    return this.props.passwordHash;
  }
  get role(): Role {
    return this.props.role;
  }
  get createdAt(): Date {
    return this.props.createdAt;
  }

  // Rede de segurança: mesmo que alguém faça res.json(trainer) por engano,
  // o hash da senha não sai no JSON. As respostas usam os DTOs de application/dtos.
  toJSON(): Omit<TrainerProps, 'passwordHash'> {
    const { passwordHash: _hidden, ...safe } = this.props;
    return safe;
  }
}
