import { Capture, NewCaptureData } from '@domain/entities/Capture';
import { ICaptureRepository } from '@domain/repositories/ICaptureRepository';
import { prisma } from './prisma';

interface CaptureRow {
  id: string;
  trainerId: string;
  pokeapiId: number;
  name: string;
  imageUrl: string | null;
  types: string[];
  hp: number;
  attack: number;
  defense: number;
  specialAttack: number;
  specialDefense: number;
  speed: number;
  isActive: boolean;
  capturedAt: Date;
}

const toCapture = (row: CaptureRow): Capture => ({
  id: row.id,
  trainerId: row.trainerId,
  pokeapiId: row.pokeapiId,
  name: row.name,
  imageUrl: row.imageUrl,
  types: row.types,
  stats: {
    hp: row.hp,
    attack: row.attack,
    defense: row.defense,
    specialAttack: row.specialAttack,
    specialDefense: row.specialDefense,
    speed: row.speed,
  },
  isActive: row.isActive,
  capturedAt: row.capturedAt,
});

export class PrismaCaptureRepository implements ICaptureRepository {
  async addToTeamIfNotFull(
    trainerId: string,
    data: NewCaptureData,
    maxTeamSize: number,
  ): Promise<Capture | null> {
    return prisma.$transaction(async (tx) => {
      // Trava a linha do treinador até o fim da transação: duas capturas
      // simultâneas do mesmo treinador passam uma de cada vez, então o
      // limite de 6 não pode ser furado por concorrência.
      await tx.$queryRaw`SELECT id FROM trainers WHERE id = ${trainerId}::uuid FOR UPDATE`;

      const activeCount = await tx.capture.count({
        where: { trainerId, isActive: true },
      });
      if (activeCount >= maxTeamSize) return null;

      const row = await tx.capture.create({
        data: {
          trainerId,
          pokeapiId: data.pokeapiId,
          name: data.name,
          imageUrl: data.imageUrl,
          types: data.types,
          hp: data.stats.hp,
          attack: data.stats.attack,
          defense: data.stats.defense,
          specialAttack: data.stats.specialAttack,
          specialDefense: data.stats.specialDefense,
          speed: data.stats.speed,
          isActive: true,
        },
      });
      return toCapture(row);
    });
  }

  async findActiveByTrainer(trainerId: string): Promise<Capture[]> {
    const rows = await prisma.capture.findMany({
      where: { trainerId, isActive: true },
      orderBy: { capturedAt: 'asc' },
    });
    return rows.map(toCapture);
  }
}
