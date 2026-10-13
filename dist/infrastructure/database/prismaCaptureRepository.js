"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaCaptureRepository = void 0;
const prisma_1 = require("./prisma");
const toCapture = (row) => ({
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
class PrismaCaptureRepository {
    async addToTeamIfNotFull(trainerId, data, maxTeamSize) {
        return prisma_1.prisma.$transaction(async (tx) => {
            // Trava a linha do treinador até o fim da transação: duas capturas
            // simultâneas do mesmo treinador passam uma de cada vez, então o
            // limite de 6 não pode ser furado por concorrência.
            await tx.$queryRaw `SELECT id FROM trainers WHERE id = ${trainerId}::uuid FOR UPDATE`;
            const activeCount = await tx.capture.count({
                where: { trainerId, isActive: true },
            });
            if (activeCount >= maxTeamSize)
                return null;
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
    async findActiveByTrainer(trainerId) {
        const rows = await prisma_1.prisma.capture.findMany({
            where: { trainerId, isActive: true },
            orderBy: { capturedAt: 'asc' },
        });
        return rows.map(toCapture);
    }
}
exports.PrismaCaptureRepository = PrismaCaptureRepository;
