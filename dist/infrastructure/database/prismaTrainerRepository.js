"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaTrainerRepository = void 0;
const Trainer_1 = require("@domain/entities/Trainer");
const ConflitError_1 = __importDefault(require("@domain/errors/ConflitError"));
const prisma_1 = require("./prisma");
const toEntity = (row) => new Trainer_1.Trainer({
    id: row.id,
    name: row.name,
    email: row.email,
    city: row.city,
    createdAt: row.createdAt ?? new Date(),
});
const errorCode = (e) => typeof e === 'object' && e !== null
    ? e.code
    : undefined;
class PrismaTrainerRepository {
    async create(data) {
        try {
            return toEntity(await prisma_1.prisma.trainer.create({ data }));
        }
        catch (error) {
            // P2002 = violação de unique (e-mail duplicado)
            if (errorCode(error) === 'P2002') {
                throw new ConflitError_1.default('Já existe um treinador com esse e-mail');
            }
            throw error;
        }
    }
    async findAll(city) {
        const rows = await prisma_1.prisma.trainer.findMany({
            where: city ? { city: { equals: city, mode: 'insensitive' } } : undefined,
            orderBy: { createdAt: 'desc' },
        });
        return rows.map(toEntity);
    }
    async findById(id) {
        const row = await prisma_1.prisma.trainer.findUnique({ where: { id } });
        return row ? toEntity(row) : null;
    }
    async findByEmail(email) {
        const row = await prisma_1.prisma.trainer.findUnique({ where: { email } });
        return row ? toEntity(row) : null;
    }
    async update(id, data) {
        try {
            return toEntity(await prisma_1.prisma.trainer.update({ where: { id }, data }));
        }
        catch (error) {
            // P2025 = registro não encontrado
            if (errorCode(error) === 'P2025')
                return null;
            if (errorCode(error) === 'P2002') {
                throw new ConflitError_1.default('Já existe um treinador com esse e-mail');
            }
            throw error;
        }
    }
    async delete(id) {
        try {
            await prisma_1.prisma.trainer.delete({ where: { id } });
            return true;
        }
        catch (error) {
            if (errorCode(error) === 'P2025')
                return false;
            throw error;
        }
    }
}
exports.PrismaTrainerRepository = PrismaTrainerRepository;
