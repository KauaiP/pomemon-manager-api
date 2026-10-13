"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PgTrainerRepository = void 0;
const Trainer_1 = require("@domain/entities/Trainer");
const ConflitError_1 = __importDefault(require("@domain/errors/ConflitError"));
const connection_1 = require("./connection");
const COLUMNS = 'id, name, email, city, created_at';
function toEntity(row) {
    return new Trainer_1.Trainer({
        id: row.id,
        name: row.name,
        email: row.email,
        city: row.city,
        createdAt: row.created_at,
    });
}
// 23505 = unique_violation no Postgres (corrida entre dois cadastros do mesmo e-mail)
function isUniqueViolation(error) {
    return (typeof error === 'object' &&
        error !== null &&
        error.code === '23505');
}
class PgTrainerRepository {
    async create(data) {
        try {
            const result = await connection_1.postgresPool.query(`INSERT INTO trainers (name, email, city)
         VALUES ($1, $2, $3)
         RETURNING ${COLUMNS}`, [data.name, data.email, data.city]);
            return toEntity(result.rows[0]);
        }
        catch (error) {
            if (isUniqueViolation(error)) {
                throw new ConflitError_1.default('Já existe um treinador com esse e-mail');
            }
            throw error;
        }
    }
    async findAll(city) {
        const result = city
            ? await connection_1.postgresPool.query(`SELECT ${COLUMNS} FROM trainers
           WHERE LOWER(city) = LOWER($1)
           ORDER BY created_at DESC`, [city])
            : await connection_1.postgresPool.query(`SELECT ${COLUMNS} FROM trainers ORDER BY created_at DESC`);
        return result.rows.map(toEntity);
    }
    async findById(id) {
        const result = await connection_1.postgresPool.query(`SELECT ${COLUMNS} FROM trainers WHERE id = $1`, [id]);
        const row = result.rows[0];
        return row ? toEntity(row) : null;
    }
    async findByEmail(email) {
        const result = await connection_1.postgresPool.query(`SELECT ${COLUMNS} FROM trainers WHERE email = $1`, [email]);
        const row = result.rows[0];
        return row ? toEntity(row) : null;
    }
    async update(id, data) {
        try {
            const result = await connection_1.postgresPool.query(`UPDATE trainers
         SET name  = COALESCE($1, name),
             email = COALESCE($2, email),
             city  = COALESCE($3, city)
         WHERE id = $4
         RETURNING ${COLUMNS}`, [data.name ?? null, data.email ?? null, data.city ?? null, id]);
            const row = result.rows[0];
            return row ? toEntity(row) : null;
        }
        catch (error) {
            if (isUniqueViolation(error)) {
                throw new ConflitError_1.default('Já existe um treinador com esse e-mail');
            }
            throw error;
        }
    }
    async delete(id) {
        const result = await connection_1.postgresPool.query('DELETE FROM trainers WHERE id = $1', [id]);
        return (result.rowCount ?? 0) > 0;
    }
}
exports.PgTrainerRepository = PgTrainerRepository;
