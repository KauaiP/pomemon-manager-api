"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaPokemonRepository = void 0;
const Pokemon_1 = require("@domain/entities/Pokemon");
const prisma_1 = require("./prisma");
const toEntity = (row) => new Pokemon_1.Pokemon({
    id: row.id,
    name: row.name,
    type: row.type,
    hp: row.hp,
    level: row.level,
});
// P2025 = registro não encontrado no update/delete
const isNotFound = (e) => typeof e === 'object' &&
    e !== null &&
    e.code === 'P2025';
class PrismaPokemonRepository {
    async findAll() {
        const rows = await prisma_1.prisma.pokemon.findMany({ orderBy: { id: 'asc' } });
        return rows.map(toEntity);
    }
    async findByType(type) {
        const rows = await prisma_1.prisma.pokemon.findMany({
            where: { type: { equals: type, mode: 'insensitive' } },
        });
        return rows.map(toEntity);
    }
    async findById(id) {
        const row = await prisma_1.prisma.pokemon.findUnique({ where: { id } });
        return row ? toEntity(row) : null;
    }
    async create(pokemon) {
        const row = await prisma_1.prisma.pokemon.create({
            data: {
                id: pokemon.id,
                name: pokemon.name,
                type: pokemon.type,
                hp: pokemon.hp,
                level: pokemon.level,
            },
        });
        return toEntity(row);
    }
    async update(id, data) {
        try {
            const row = await prisma_1.prisma.pokemon.update({
                where: { id },
                data: {
                    name: data.name,
                    type: data.type,
                    hp: data.hp,
                    level: data.level,
                },
            });
            return toEntity(row);
        }
        catch (error) {
            if (isNotFound(error))
                return null;
            throw error;
        }
    }
    async updateLevel(id, level) {
        // updateMany não lança erro quando o id não existe (só não altera nada)
        await prisma_1.prisma.pokemon.updateMany({ where: { id }, data: { level } });
    }
    async delete(id) {
        try {
            await prisma_1.prisma.pokemon.delete({ where: { id } });
            return true;
        }
        catch (error) {
            if (isNotFound(error))
                return false;
            throw error;
        }
    }
    async exists(id) {
        return (await prisma_1.prisma.pokemon.count({ where: { id } })) > 0;
    }
}
exports.PrismaPokemonRepository = PrismaPokemonRepository;
