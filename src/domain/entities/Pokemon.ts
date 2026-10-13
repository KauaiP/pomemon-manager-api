export interface PokemonProps {
  id: string;
  name: string;
  type: string;
  hp: number;
  level: number;
}

export class Pokemon {
  private props: PokemonProps;

  constructor(props: PokemonProps) {
    this.props = props;
  }

  get id() {
    return this.props.id;
  }

  set id(id: string) {
    this.props.id = id;
  }

  get name() {
    return this.props.name;
  }

  set name(name: string) {
    this.props.name = name;
  }

  get type() {
    return this.props.type;
  }

  set type(type: string) {
    this.props.type = type;
  }

  get hp() {
    return this.props.hp;
  }

  set hp(hp: number) {
    this.props.hp = hp;
  }

  set level(level: number) {
    this.props.level = level;
  }

  get level() {
    return this.props.level;
  }
}
