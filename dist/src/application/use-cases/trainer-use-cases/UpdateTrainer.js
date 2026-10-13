"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTrainerUseCase = void 0;
const ConflitError_1 = __importDefault(require("@domain/errors/ConflitError"));
const NotFoundError_1 = __importDefault(require("@domain/errors/NotFoundError"));
const ValidationError_1 = __importDefault(require("@domain/errors/ValidationError"));
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
class UpdateTrainerUseCase {
    trainerRepository;
    constructor(trainerRepository) {
        this.trainerRepository = trainerRepository;
    }
    async execute({ id, ...fields }) {
        const data = {};
        if (fields.name !== undefined) {
            const name = fields.name.trim();
            if (!name || name.length > 150)
                throw new ValidationError_1.default('Nome inválido');
            data.name = name;
        }
        if (fields.email !== undefined) {
            const email = fields.email.trim().toLowerCase();
            if (!EMAIL_REGEX.test(email) || email.length > 255) {
                throw new ValidationError_1.default('E-mail inválido');
            }
            const other = await this.trainerRepository.findByEmail(email);
            if (other && other.id !== id) {
                throw new ConflitError_1.default('Já existe um treinador com esse e-mail');
            }
            data.email = email;
        }
        if (fields.city !== undefined) {
            const city = fields.city.trim();
            if (!city || city.length > 100)
                throw new ValidationError_1.default('Cidade inválida');
            data.city = city;
        }
        if (Object.keys(data).length === 0) {
            throw new ValidationError_1.default('Informe ao menos um campo: name, email ou city');
        }
        const updated = await this.trainerRepository.update(id, data);
        if (!updated)
            throw new NotFoundError_1.default('Treinador não encontrado');
        return updated;
    }
}
exports.UpdateTrainerUseCase = UpdateTrainerUseCase;
