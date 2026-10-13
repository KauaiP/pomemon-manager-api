"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrainerController = void 0;
const ConflitError_1 = __importDefault(require("@domain/errors/ConflitError"));
const NotFoundError_1 = __importDefault(require("@domain/errors/NotFoundError"));
const ValidationError_1 = __importDefault(require("@domain/errors/ValidationError"));
class TrainerController {
    createTrainer;
    listTrainers;
    getTrainerById;
    updateTrainer;
    deleteTrainer;
    constructor(createTrainer, listTrainers, getTrainerById, updateTrainer, deleteTrainer) {
        this.createTrainer = createTrainer;
        this.listTrainers = listTrainers;
        this.getTrainerById = getTrainerById;
        this.updateTrainer = updateTrainer;
        this.deleteTrainer = deleteTrainer;
    }
    handleError(error, res) {
        if (error instanceof ValidationError_1.default) {
            return res.status(400).json({ error: error.message });
        }
        if (error instanceof NotFoundError_1.default) {
            return res.status(404).json({ error: error.message });
        }
        if (error instanceof ConflitError_1.default) {
            return res.status(409).json({ error: error.message });
        }
        console.error(error);
        return res.status(500).json({ error: 'Erro interno do servidor' });
    }
    create = async (req, res) => {
        try {
            const { name, email, city } = req.body ?? {};
            const trainer = await this.createTrainer.execute({ name, email, city });
            return res.status(201).json(trainer);
        }
        catch (error) {
            return this.handleError(error, res);
        }
    };
    list = async (req, res) => {
        try {
            const city = typeof req.query.city === 'string' ? req.query.city : undefined;
            const trainers = await this.listTrainers.execute(city);
            return res.status(200).json(trainers);
        }
        catch (error) {
            return this.handleError(error, res);
        }
    };
    getById = async (req, res) => {
        try {
            const trainer = await this.getTrainerById.execute(String(req.params.id));
            return res.status(200).json(trainer);
        }
        catch (error) {
            return this.handleError(error, res);
        }
    };
    update = async (req, res) => {
        try {
            const { name, email, city } = req.body ?? {};
            const trainer = await this.updateTrainer.execute({
                id: String(req.params.id),
                name,
                email,
                city,
            });
            return res.status(200).json(trainer);
        }
        catch (error) {
            return this.handleError(error, res);
        }
    };
    delete = async (req, res) => {
        try {
            await this.deleteTrainer.execute(String(req.params.id));
            return res.status(204).send();
        }
        catch (error) {
            return this.handleError(error, res);
        }
    };
}
exports.TrainerController = TrainerController;
