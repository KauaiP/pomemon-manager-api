import { Router } from 'express';
import { validate } from '@infrastructure/http/middlewares/validate';
import { pokedexSearchQuerySchema } from '@infrastructure/http/schemas/capture.schemas';
import { makePokedexController } from '@main/factories/makePokedexFactory';

const pokedexRoutes = Router();
const pokedexController = makePokedexController();

pokedexRoutes.get(
  '/search',
  validate({ query: pokedexSearchQuerySchema }),
  (req, res) => {
    /*
    #swagger.tags = ['Pokedex']
    #swagger.summary = 'Consulta um Pokémon direto na PokeAPI'
    #swagger.description = 'Busca por nome (ex.: pikachu) e devolve o DTO formatado: id, nome, tipos, imagem e atributos base.'
    #swagger.parameters['name'] = { in: 'query', description: 'Nome do Pokémon', required: true, type: 'string', example: 'pikachu' }
    #swagger.responses[200] = { description: 'Pokémon encontrado' }
    #swagger.responses[400] = { description: 'Parâmetro inválido' }
    #swagger.responses[404] = { description: 'Não existe na PokeAPI' }
    #swagger.responses[502] = { description: 'PokeAPI indisponível' }
  */
    return pokedexController.search(req, res);
  },
);

export { pokedexRoutes };
