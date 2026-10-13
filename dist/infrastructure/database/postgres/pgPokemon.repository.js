"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PgUserRepository = void 0;
// src/infrastructure/database/postgres/pg-user-repository.ts
const Pokemon_1 = require("@domain/entities/Pokemon");
const connection_1 = require("./connection");
class PgUserRepository {
    async create(pokemon) {
        const query = `
    INSERT INTO pokemon (id, name, type, hp)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING id, name, type, hp, level
  `;
        const result = await connection_1.postgresPool.query(query, [
            pokemon.id,
            pokemon.name,
            pokemon.type,
            pokemon.hp,
            pokemon.level,
        ]);
        const row = result.rows[0];
        return new Pokemon_1.Pokemon({
            id: row.id,
            name: row.name,
            type: row.type,
            hp: row.hp,
            level: row.level,
        });
    }
    async findByType(type) {
        const query = `SELECT id, name, type, hp, level FROM pokemon WHERE type = $1`;
        const result = await connection_1.postgresPool.query(query, [type]);
        if (result.rows.length === 0) {
            return null;
        }
        return result.rows.map((row) => new Pokemon_1.Pokemon({
            id: row.id,
            name: row.name,
            type: row.type,
            hp: row.hp,
            level: row.level,
        }));
    }
    async findAll() {
        const query = `SELECT id, name, type, hp, level FROM pokemon`;
        const result = await connection_1.postgresPool.query(query);
        return result.rows.map((row) => new Pokemon_1.Pokemon({
            id: row.id,
            name: row.name,
            type: row.type,
            hp: row.hp,
            level: row.level,
        }));
    }
    async findById(id) {
        const query = `SELECT id, name, type, hp, level FROM pokemon WHERE id = $1`;
        const result = await connection_1.postgresPool.query(query, [id]);
        if (result.rows.length === 0) {
            return null;
        }
        const row = result.rows[0];
        return new Pokemon_1.Pokemon({
            id: row.id,
            name: row.name,
            type: row.type,
            hp: row.hp,
            level: row.level,
        });
    }
    async update(id, data) {
        const query = `
        UPDATE pokemon
        SET name = COALESCE($1, name),
            type = COALESCE($2, type),
            hp   = COALESCE($3, hp),
            level = COALESCE($4, level)
        WHERE id = $4
        RETURNING id, name, type, hp
    `;
        const result = await connection_1.postgresPool.query(query, [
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
        return new Pokemon_1.Pokemon({
            id: row.id,
            name: row.name,
            type: row.type,
            hp: row.hp,
            level: row.level,
        });
    }
    async delete(id) {
        const result = await connection_1.postgresPool.query('DELETE FROM pokemon WHERE id = $1', [id]);
        return (result.rowCount ?? 0) > 0;
    }
    async updateLevel(id, level) {
        const query = `UPDATE pokemon
                    SET level = $1
                    WHERE id = $2`;
        await connection_1.postgresPool.query(query, [level, id]);
    }
}
exports.PgUserRepository = PgUserRepository;
