"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CreateTrainerUseCase = void 0;
const ValidationError_1 = __importDefault(require("@domain/errors/ValidationError"));
const ConflitError_1 = __importDefault(require("@domain/errors/ConflitError"));
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
class CreateTrainerUseCase {
    trainerRepository;
    constructor(trainerRepository) {
        this.trainerRepository = trainerRepository;
    }
    async execute(data) {
        const name = data.name?.trim();
        const email = data.email?.trim().toLowerCase();
        const city = data.city?.trim();
        if (!name || name.length > 150) {
            throw new ValidationError_1.default('Nome é obrigatório (máx. 150 caracteres)');
        }
        if (!email || email.length > 255 || !EMAIL_REGEX.test(email)) {
            throw new ValidationError_1.default('E-mail inválido');
        }
        if (!city || city.length > 100) {
            throw new ValidationError_1.default('Cidade é obrigatória (máx. 100 caracteres)');
        }
        const existing = await this.trainerRepository.findByEmail(email);
        if (existing) {
            throw new ConflitError_1.default('Já existe um treinador com esse e-mail');
        }
        return this.trainerRepository.create({ name, email, city });
    }
}
exports.CreateTrainerUseCase = CreateTrainerUseCase;
