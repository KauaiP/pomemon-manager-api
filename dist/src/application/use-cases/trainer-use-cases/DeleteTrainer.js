"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeleteTrainerUseCase = void 0;
const NotFoundError_1 = __importDefault(require("@domain/errors/NotFoundError"));
class DeleteTrainerUseCase {
    trainerRepository;
    constructor(trainerRepository) {
        this.trainerRepository = trainerRepository;
    }
    async execute(id) {
        const deleted = await this.trainerRepository.delete(id);
        if (!deleted)
            throw new NotFoundError_1.default('Treinador não encontrado');
    }
}
exports.DeleteTrainerUseCase = DeleteTrainerUseCase;
