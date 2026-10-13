"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeCaptureController = makeCaptureController;
const CapturePokemon_1 = require("@application/use-cases/capture/CapturePokemon");
const GetTrainerTeam_1 = require("@application/use-cases/capture/GetTrainerTeam");
const prismaCaptureRepository_1 = require("@infrastructure/database/prismaCaptureRepository");
const prismaTrainerRepository_1 = require("@infrastructure/database/prismaTrainerRepository");
const capture_controller_1 = require("@infrastructure/http/controllers/capture.controller");
const PokeApiGateway_1 = require("@infrastructure/providers/PokeApiGateway");
function makeCaptureController() {
    const trainerRepository = new prismaTrainerRepository_1.PrismaTrainerRepository();
    const captureRepository = new prismaCaptureRepository_1.PrismaCaptureRepository();
    const pokeApiGateway = new PokeApiGateway_1.PokeApiGateway();
    return new capture_controller_1.CaptureController(new CapturePokemon_1.CapturePokemonUseCase(trainerRepository, captureRepository, pokeApiGateway), new GetTrainerTeam_1.GetTrainerTeamUseCase(trainerRepository, captureRepository));
}
