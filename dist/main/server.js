"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const swagger_1 = require("@main/config/swagger");
const pokemon_routes_1 = require("@infrastructure/http/routes/pokemon.routes");
const trainer_routes_1 = require("@infrastructure/http/routes/trainer.routes");
const errorHandler_1 = require("@infrastructure/http/middlewares/errorHandler");
const app = (0, express_1.default)();
app.use(express_1.default.json());
// Configura o Swagger UI na rota /api/docs (Requisito da Entrega 1)
(0, swagger_1.setupSwagger)(app);
// Registra os módulos de rotas sob seus respectivos prefixos REST
app.use('/api/v1/users', pokemon_routes_1.pokemonRoutes);
app.use('/api/v1/trainers', trainer_routes_1.trainerRoutes);
app.use(errorHandler_1.errorHandler);
const PORT = 3333;
app.listen(PORT, () => {
    console.log(` [server]: Servidor rodando em http://localhost:${PORT}`);
});
