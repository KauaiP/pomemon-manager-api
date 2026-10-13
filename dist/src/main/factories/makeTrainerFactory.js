"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeTrainerController = makeTrainerController;
const PgTrainer_repository_1 = require("@infrastructure/database/postgres/PgTrainer.repository");
const trainer_controller_1 = require("@infrastructure/http/controllers/trainer.controller");
const CreateTrainer_1 = require("@application/use-cases/trainer-use-cases/CreateTrainer");
const ListTrainers_1 = require("@application/use-cases/trainer-use-cases/ListTrainers");
const GetTrainerByID_1 = require("@application/use-cases/trainer-use-cases/GetTrainerByID");
const UpdateTrainer_1 = require("@application/use-cases/trainer-use-cases/UpdateTrainer");
const DeleteTrainer_1 = require("@application/use-cases/trainer-use-cases/DeleteTrainer");
function makeTrainerController() {
    const trainerRepository = new PgTrainer_repository_1.PgTrainerRepository();
    return new trainer_controller_1.TrainerController(new CreateTrainer_1.CreateTrainerUseCase(trainerRepository), new ListTrainers_1.ListTrainersUseCase(trainerRepository), new GetTrainerByID_1.GetTrainerByIdUseCase(trainerRepository), new UpdateTrainer_1.UpdateTrainerUseCase(trainerRepository), new DeleteTrainer_1.DeleteTrainerUseCase(trainerRepository));
}
