"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PokeApiGateway = void 0;
const zod_1 = require("zod");
const app_error_1 = require("@domain/errors/app-error");
// Valida o que vem da API externa: se ela mudar o formato, falhamos aqui
// com um erro claro, em vez de propagar dados quebrados para o domínio.
const pokeApiResponseSchema = zod_1.z.object({
    id: zod_1.z.number(),
    name: zod_1.z.string(),
    height: zod_1.z.number(),
    weight: zod_1.z.number(),
    types: zod_1.z.array(zod_1.z.object({ type: zod_1.z.object({ name: zod_1.z.string() }) })),
    stats: zod_1.z.array(zod_1.z.object({ base_stat: zod_1.z.number(), stat: zod_1.z.object({ name: zod_1.z.string() }) })),
    sprites: zod_1.z.object({
        front_default: zod_1.z.string().nullable(),
        other: zod_1.z
            .object({
            'official-artwork': zod_1.z
                .object({ front_default: zod_1.z.string().nullable() })
                .optional(),
        })
            .optional(),
    }),
});
class PokeApiGateway {
    baseUrl;
    timeoutMs;
    constructor(baseUrl = process.env.POKEAPI_BASE_URL ??
        'https://pokeapi.co/api/v2', timeoutMs = 5000) {
        this.baseUrl = baseUrl;
        this.timeoutMs = timeoutMs;
    }
    async getPokemon(nameOrId) {
        const url = `${this.baseUrl}/pokemon/${encodeURIComponent(String(nameOrId).toLowerCase())}`;
        let response;
        try {
            response = await fetch(url, {
                headers: { Accept: 'application/json' },
                signal: AbortSignal.timeout(this.timeoutMs),
            });
        }
        catch {
            throw new app_error_1.AppError('PokeAPI indisponível ou demorou para responder', 502);
        }
        if (response.status === 404)
            return null;
        if (!response.ok) {
            throw new app_error_1.AppError(`PokeAPI respondeu com status ${response.status}`, 502);
        }
        let body;
        try {
            body = await response.json();
        }
        catch {
            throw new app_error_1.AppError('Resposta inesperada da PokeAPI', 502);
        }
        const parsed = pokeApiResponseSchema.safeParse(body);
        if (!parsed.success) {
            throw new app_error_1.AppError('Resposta inesperada da PokeAPI', 502);
        }
        const data = parsed.data;
        const stat = (name) => data.stats.find((s) => s.stat.name === name)?.base_stat ?? 0;
        const stats = {
            hp: stat('hp') || 1,
            attack: stat('attack'),
            defense: stat('defense'),
            specialAttack: stat('special-attack'),
            specialDefense: stat('special-defense'),
            speed: stat('speed'),
        };
        const sprite = data.sprites.front_default;
        return {
            id: data.id,
            name: data.name,
            types: data.types.map((t) => t.type.name),
            hp: stats.hp,
            height: data.height,
            weight: data.weight,
            sprite,
            imageUrl: data.sprites.other?.['official-artwork']?.front_default ?? sprite,
            stats,
        };
    }
}
exports.PokeApiGateway = PokeApiGateway;
