import express from 'express';
import { setupSwagger } from '@main/config/swagger';
import { pokemonRoutes } from '@infrastructure/http/routes/pokemon.routes';
import { trainerRoutes } from '@infrastructure/http/routes/trainer.routes';
import { errorHandler } from '@infrastructure/http/middlewares/errorHandler';
import { pokedexRoutes } from '@infrastructure/http/routes/pokedex.routes';
import { captureRoutes } from '@infrastructure/http/routes/capture.routes';

const app = express();

app.use(express.json());

// Configura o Swagger UI na rota /api/docs (Requisito da Entrega 1)
setupSwagger(app);

// Registra os módulos de rotas sob seus respectivos prefixos REST
app.use('/api/v1/users', pokemonRoutes);
app.use('/api/v1/trainers', trainerRoutes);
app.use('/api/v1/pokedex', pokedexRoutes);
app.use('/api/v1/trainers', captureRoutes);

app.use(errorHandler);

const PORT = 3333;

app.listen(PORT, () => {
  console.log(` [server]: Servidor rodando em http://localhost:${PORT}`);
});
