export interface BaseStats {
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
}

export interface NewCaptureData {
  pokeapiId: number;
  name: string;
  imageUrl: string | null;
  types: string[];
  stats: BaseStats;
}

export interface Capture extends NewCaptureData {
  id: string;
  trainerId: string;
  isActive: boolean;
  capturedAt: Date;
}