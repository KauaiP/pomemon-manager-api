import { Router } from 'express';
import { validate } from '@infrastructure/http/middlewares/validate';
import { pokedexSearchQuerySchema } from '@infrastructure/http/schemas/pokemon.schemas';
import { AppContainer } from '@main/container';
import { makePokedexController } from '@main/factories/makePokedexFactory';

export function makePokedexRoutes(container: AppContainer): Router {
  const pokedexRoutes = Router();
  const pokedexController = makePokedexController(container);

  pokedexRoutes.get(
    '/search',
    validate({ query: pokedexSearchQuerySchema }),
    (req, res) => {
      /*
    #swagger.tags = ['Pokedex']
    #swagger.summary = 'Consulta um Pokémon direto na PokéAPI (não salva nada)'
    #swagger.parameters['name'] = { in: 'query', description: 'Nome do Pokémon', required: true, type: 'string', example: 'pikachu' }
    #swagger.responses[200] = { description: 'Pokémon encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Pokemon' } } } }
    #swagger.responses[400] = { description: 'Parâmetro inválido' }
    #swagger.responses[404] = { description: 'Não existe na PokéAPI' }
    #swagger.responses[502] = { description: 'PokéAPI indisponível' }
  */
      return pokedexController.search(req, res);
    },
  );

  return pokedexRoutes;
}
