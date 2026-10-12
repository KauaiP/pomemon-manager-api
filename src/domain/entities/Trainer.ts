export interface TrainerProps {
  id: string;
  name: string;
  email: string;
  city: string;
  createdAt: Date;
}

export class Trainer {
  private props: TrainerProps;

  constructor(props: TrainerProps) {
    this.props = props;
  }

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
}
