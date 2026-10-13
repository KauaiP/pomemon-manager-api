"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GetTrainerTeamUseCase = void 0;
const app_error_1 = require("@domain/errors/app-error");
const team_rules_1 = require("@domain/rules/team.rules");
class GetTrainerTeamUseCase {
    trainerRepository;
    captureRepository;
    constructor(trainerRepository, captureRepository) {
        this.trainerRepository = trainerRepository;
        this.captureRepository = captureRepository;
    }
    async execute(trainerId) {
        const trainer = await this.trainerRepository.findById(trainerId);
        if (!trainer)
            throw new app_error_1.AppError('Treinador não encontrado', 404);
        const pokemons = await this.captureRepository.findActiveByTrainer(trainerId);
        return {
            trainerId,
            trainerName: trainer.name,
            size: pokemons.length,
            maxSize: team_rules_1.MAX_ACTIVE_TEAM_SIZE,
            pokemons,
        };
    }
}
exports.GetTrainerTeamUseCase = GetTrainerTeamUseCase;
