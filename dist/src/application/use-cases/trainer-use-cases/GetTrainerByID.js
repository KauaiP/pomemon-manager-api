"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetTrainerByIdUseCase = void 0;
const NotFoundError_1 = __importDefault(require("@domain/errors/NotFoundError"));
class GetTrainerByIdUseCase {
    trainerRepository;
    constructor(trainerRepository) {
        this.trainerRepository = trainerRepository;
    }
    async execute(id) {
        const trainer = await this.trainerRepository.findById(id);
        if (!trainer)
            throw new NotFoundError_1.default('Treinador não encontrado');
        return trainer;
    }
}
exports.GetTrainerByIdUseCase = GetTrainerByIdUseCase;
