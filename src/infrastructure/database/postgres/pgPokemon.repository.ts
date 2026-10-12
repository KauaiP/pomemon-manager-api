// src/infrastructure/database/postgres/pg-user-repository.ts
import { Pokemon } from '@domain/entities/Pokemon';
import { IPokemonRepository } from '@domain/repositories/IPokemonRepository';
import { postgresPool } from './connection';

export class PgUserRepository implements IPokemonRepository {
  async create(pokemon: Pokemon): Promise<Pokemon> {
    const query = `
    INSERT INTO pokemon (id, name, type, hp)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, name, type, hp, level
  `;

    const result = await postgresPool.query<Pokemon>(query, [
      pokemon.id,
      pokemon.name,
      pokemon.type,
      pokemon.hp,
      pokemon.level,
    ]);

    const row = result.rows[0];

    return new Pokemon({
      id: row.id,
      name: row.name,
      type: row.type,
      hp: row.hp,
      level: row.level,
    });
  }

  async findByType(type: string): Promise<Pokemon[] | null> {
    const query = `SELECT id, name, type, hp, level FROM pokemon WHERE type = $1`;
    const result = await postgresPool.query(query, [type]);

    if (result.rows.length === 0) {
      return null;
    }

    return result.rows.map(
      (row) =>
        new Pokemon({
          id: row.id,
          name: row.name,
          type: row.type,
          hp: row.hp,
          level: row.level,
        }),
    );
  }

  async findAll(): Promise<Pokemon[]> {
    const query = `SELECT id, name, type, hp, level FROM pokemon`;
    const result = await postgresPool.query(query);

    return result.rows.map(
      (row) =>
        new Pokemon({
          id: row.id,
          name: row.name,
          type: row.type,
          hp: row.hp,
          level: row.level,
        }),
    );
  }

  async findById(id: string): Promise<Pokemon | null> {
    const query = `SELECT id, name, type, hp, level FROM pokemon WHERE id = $1`;
    const result = await postgresPool.query(query, [id]);

    if (result.rows.length === 0) {
      return null;
    }

    const row = result.rows[0];
    return new Pokemon({
      id: row.id,
      name: row.name,
      type: row.type,
      hp: row.hp,
      level: row.level,
    });
  }

  async update(id: string, data: Partial<Pokemon>): Promise<Pokemon | null> {
    const query = `
        UPDATE pokemon
        SET name = COALESCE($1, name),
            type = COALESCE($2, type),
            hp   = COALESCE($3, hp),
            level = COALESCE($4, level)
        WHERE id = $4
        RETURNING id, name, type, hp
    `;

    const result = await postgresPool.query<Pokemon>(query, [
      data.name ?? null,
      data.type ?? null,
      data.level ?? null,
      data.hp ?? null,
      id,
    ]);

    const row = result.rows[0];

    if (result.rows.length === 0) {
      return null;
    }

    return new Pokemon({
      id: row.id,
      name: row.name,
      type: row.type,
      hp: row.hp,
      level: row.level,
    });
  }

  async delete(id: string): Promise<boolean> {
    const result = await postgresPool.query(
      'DELETE FROM pokemon WHERE id = $1',
      [id],
    );

    return (result.rowCount ?? 0) > 0;
  }

  async updateLevel(id: string, level: number): Promise<void> {
    const query = `UPDATE pokemon
                    SET level = $1
                    WHERE id = $2`;
    await postgresPool.query(query, [level, id]);
  }
}
