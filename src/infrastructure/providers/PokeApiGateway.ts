import { z } from 'zod';
import { Pokemon } from '@domain/entities/Pokemon';
import { AppError } from '@domain/errors/app-error';
import { IPokeApiGateway } from '@domain/gateways/IPokeApiGateway';

// Valida o que vem da API externa: se ela mudar o formato, falhamos aqui
// com um erro claro, em vez de propagar dados quebrados para o domínio.
const pokeApiResponseSchema = z.object({
  id: z.number(),
  name: z.string(),
  height: z.number(),
  weight: z.number(),
  types: z.array(z.object({ type: z.object({ name: z.string() }) })),
  stats: z.array(
    z.object({ base_stat: z.number(), stat: z.object({ name: z.string() }) }),
  ),
  sprites: z.object({
    front_default: z.string().nullable(),
    other: z
      .object({
        'official-artwork': z
          .object({ front_default: z.string().nullable() })
          .optional(),
      })
      .optional(),
  }),
});

export class PokeApiGateway implements IPokeApiGateway {
  constructor(
    private readonly baseUrl: string = process.env.POKEAPI_BASE_URL ??
      'https://pokeapi.co/api/v2',
    private readonly timeoutMs: number = 5000,
  ) {}

  async getPokemon(nameOrId: string | number): Promise<Pokemon | null> {
    const url = `${this.baseUrl}/pokemon/${encodeURIComponent(
      String(nameOrId).toLowerCase(),
    )}`;

    let response: Response;
    try {
      response = await fetch(url, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(this.timeoutMs),
      });
    } catch {
      throw new AppError('PokeAPI indisponível ou demorou para responder', 502);
    }

    if (response.status === 404) return null;
    if (!response.ok) {
      throw new AppError(
        `PokeAPI respondeu com status ${response.status}`,
        502,
      );
    }

    let body: unknown;
    try {
      body = await response.json();
    } catch {
      throw new AppError('Resposta inesperada da PokeAPI', 502);
    }

    const parsed = pokeApiResponseSchema.safeParse(body);
    if (!parsed.success) {
      throw new AppError('Resposta inesperada da PokeAPI', 502);
    }

    // Traduz o formato da PokéAPI para a entidade do domínio
    const data = parsed.data;
    const stat = (name: string): number =>
      data.stats.find((s) => s.stat.name === name)?.base_stat ?? 0;

    return new Pokemon({
      id: data.id,
      name: data.name,
      types: data.types.map((t) => t.type.name),
      imageUrl:
        data.sprites.other?.['official-artwork']?.front_default ??
        data.sprites.front_default,
      height: data.height,
      weight: data.weight,
      stats: {
        hp: stat('hp'),
        attack: stat('attack'),
        defense: stat('defense'),
        specialAttack: stat('special-attack'),
        specialDefense: stat('special-defense'),
        speed: stat('speed'),
      },
    });
  }
}
