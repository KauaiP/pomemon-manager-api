import { Router } from 'express';
import { AppContainer } from '@main/container';
import { makePokemonController } from '@main/factories/makePokemonFactory';
import { validate } from '@infrastructure/http/middlewares/validate';
import { authorize } from '@infrastructure/http/middlewares/authorize';
import { makeAuthMiddleware } from '@main/factories/makeAuthMiddleware';
import {
  importPokemonParamSchema,
  listPokemonsQuerySchema,
  pokemonIdParamSchema,
} from '@infrastructure/http/schemas/pokemon.schemas';

// Catálogo local. Os Pokémon entram nele só vindos da PokéAPI (import ou captura).
export function makePokemonRoutes(container: AppContainer): Router {
  const pokemonRoutes = Router();
  const pokemonController = makePokemonController(container);
  const authenticate = makeAuthMiddleware(container);

  pokemonRoutes.get('/', validate({ query: listPokemonsQuerySchema }), (req, res) => {
    /*
    #swagger.tags = ['Pokemons']
    #swagger.summary = 'Lista os Pokémon do catálogo'
    #swagger.parameters['type'] = { in: 'query', required: false, type: 'string', description: 'Filtra por tipo (ex.: fire, water)' }
    #swagger.responses[200] = {
      description: 'Lista do catálogo',
      content: { 'application/json': { schema: { type: 'array', items: { $ref: '#/components/schemas/Pokemon' } } } }
    }
  */
    return pokemonController.list(req, res);
  });

  pokemonRoutes.get('/:id', validate({ params: pokemonIdParamSchema }), (req, res) => {
    /*
    #swagger.tags = ['Pokemons']
    #swagger.summary = 'Busca um Pokémon do catálogo pelo número da PokéAPI'
    #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer', example: 25 }
    #swagger.responses[200] = { description: 'Pokémon encontrado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Pokemon' } } } }
    #swagger.responses[400] = { description: 'id inválido' }
    #swagger.responses[404] = { description: 'Não está no catálogo' }
  */
    return pokemonController.getById(req, res);
  });

  pokemonRoutes.post(
    '/import/:nameOrId',
    authenticate,
    validate({ params: importPokemonParamSchema }),
    (req, res) => {
      /*
      #swagger.tags = ['Pokemons']
      #swagger.summary = 'Importa um Pokémon da PokéAPI para o catálogo (precisa de login)'
      #swagger.security = [{ "bearerAuth": [] }]
      #swagger.parameters['nameOrId'] = { in: 'path', required: true, type: 'string', example: 'pikachu' }
      #swagger.responses[201] = { description: 'Pokémon importado', content: { 'application/json': { schema: { $ref: '#/components/schemas/Pokemon' } } } }
      #swagger.responses[401] = { description: 'Sem token ou token inválido' }
      #swagger.responses[404] = { description: 'Não existe na PokéAPI' }
      #swagger.responses[409] = { description: 'Já está no catálogo' }
      #swagger.responses[502] = { description: 'PokéAPI indisponível' }
    */
      return pokemonController.import(req, res);
    },
  );

  pokemonRoutes.delete(
    '/:id',
    authenticate,
    authorize('GYM_LEADER'),
    validate({ params: pokemonIdParamSchema }),
    (req, res) => {
      /*
    #swagger.tags = ['Pokemons']
    #swagger.summary = 'Remove um Pokémon do catálogo (só GYM_LEADER)'
    #swagger.security = [{ "bearerAuth": [] }]
    #swagger.responses[401] = { description: 'Sem token ou token inválido' }
    #swagger.responses[403] = { description: 'Não é GYM_LEADER' }
    #swagger.parameters['id'] = { in: 'path', required: true, type: 'integer', example: 25 }
    #swagger.responses[204] = { description: 'Removido' }
    #swagger.responses[404] = { description: 'Não está no catálogo' }
    #swagger.responses[409] = { description: 'Pertence a algum treinador' }
  */
      return pokemonController.delete(req, res);
    },
  );

  return pokemonRoutes;
}
