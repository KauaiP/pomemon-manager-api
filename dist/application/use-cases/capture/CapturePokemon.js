"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CapturePokemonUseCase = void 0;
const app_error_1 = require("@domain/errors/app-error");
const team_rules_1 = require("@domain/rules/team.rules");
class CapturePokemonUseCase {
    trainerRepository;
    captureRepository;
    pokeApiGateway;
    constructor(trainerRepository, captureRepository, pokeApiGateway) {
        this.trainerRepository = trainerRepository;
        this.captureRepository = captureRepository;
        this.pokeApiGateway = pokeApiGateway;
    }
    async execute({ trainerId, pokemonName, }) {
        // 1) O treinador existe? (checa antes de gastar uma chamada externa)
        const trainer = await this.trainerRepository.findById(trainerId);
        if (!trainer)
            throw new app_error_1.AppError('Treinador não encontrado', 404);
        // 2) Busca imagem, atributos base e tipos na PokeAPI
        const external = await this.pokeApiGateway.getPokemon(pokemonName);
        if (!external)
            throw new app_error_1.AppError('Pokémon não encontrado na PokeAPI', 404);
        // 3) Regra de negócio + persistência (atômico): máximo de 6 no time ativo
        const capture = await this.captureRepository.addToTeamIfNotFull(trainerId, {
            pokeapiId: external.id,
            name: external.name,
            imageUrl: external.imageUrl,
            types: external.types,
            stats: external.stats,
        }, team_rules_1.MAX_ACTIVE_TEAM_SIZE);
        if (!capture) {
            throw new app_error_1.AppError(`O time ativo já tem ${team_rules_1.MAX_ACTIVE_TEAM_SIZE} Pokémon (limite máximo)`, 422);
        }
        return capture;
    }
}
exports.CapturePokemonUseCase = CapturePokemonUseCase;
