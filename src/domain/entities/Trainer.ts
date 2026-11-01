export interface TrainerProps {
  id: string;
  name: string;
  email: string;
  city: string;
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
  get createdAt(): Date {
    return this.props.createdAt;
  }

  // Getters não entram no JSON; sem isso o res.json() devolveria { props: {...} }
  toJSON(): TrainerProps {
    return { ...this.props };
  }
}
