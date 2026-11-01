export interface BaseStats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface PokemonProps {
  id: number; // número na PokéAPI (Pikachu = 25)
  name: string;
  types: string[];
  imageUrl: string | null;
  height: number;
  weight: number;
  stats: BaseStats;
}

export class Pokemon {
  constructor(private readonly props: PokemonProps) {}

  get id(): number {
    return this.props.id;
  }
  get name(): string {
    return this.props.name;
  }
  get types(): string[] {
    return this.props.types;
  }
  get imageUrl(): string | null {
    return this.props.imageUrl;
  }
  get height(): number {
    return this.props.height;
  }
  get weight(): number {
    return this.props.weight;
  }
  get stats(): BaseStats {
    return this.props.stats;
  }

  // Getters não entram no JSON; sem isso o res.json() devolveria { props: {...} }
  toJSON(): PokemonProps {
    return { ...this.props, stats: { ...this.props.stats } };
  }
}
