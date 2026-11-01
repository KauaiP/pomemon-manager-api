import express from 'express';
import { setupSwagger } from '@main/config/swagger';
import { pokemonRoutes } from '@infrastructure/http/routes/pokemon.routes';
import { trainerRoutes } from '@infrastructure/http/routes/trainer.routes';
import { pokedexRoutes } from '@infrastructure/http/routes/pokedex.routes';
import { captureRoutes } from '@infrastructure/http/routes/capture.routes';
import { errorHandler } from '@infrastructure/http/middlewares/errorHandler';

const app = express();

app.use(express.json());

// Swagger UI em /api/docs
setupSwagger(app);

app.use('/api/v1/pokedex', pokedexRoutes);
app.use('/api/v1/pokemons', pokemonRoutes);
app.use('/api/v1/trainers', trainerRoutes);
app.use('/api/v1/trainers', captureRoutes);

// Precisa ser o último: recebe os erros de todas as rotas
app.use(errorHandler);

const PORT = Number(process.env.PORT) || 3333;

app.listen(PORT, () => {
  console.log(` [server]: Servidor rodando em http://localhost:${PORT}`);
});
