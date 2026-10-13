"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CaptureController = void 0;
class CaptureController {
    capturePokemon;
    getTrainerTeam;
    constructor(capturePokemon, getTrainerTeam) {
        this.capturePokemon = capturePokemon;
        this.getTrainerTeam = getTrainerTeam;
    }
    capture = async (req, res) => {
        const capture = await this.capturePokemon.execute({
            trainerId: String(req.params.trainerId),
            pokemonName: req.body.pokemonName,
        });
        return res.status(201).json(capture);
    };
    team = async (req, res) => {
        const team = await this.getTrainerTeam.execute(String(req.params.trainerId));
        return res.status(200).json(team);
    };
}
exports.CaptureController = CaptureController;
