import { Trainer } from '@domain/entities/Trainer';
import ConflitError from '@domain/errors/ConflitError';
import {
  ITrainerRepository,
  NewTrainerData,
} from '@domain/repositories/ITrainerRepository';
import { postgresPool } from './connection';

interface TrainerRow {
  id: string;
  name: string;
  email: string;
  city: string;
  created_at: Date;
}

const COLUMNS = 'id, name, email, city, created_at';

function toEntity(row: TrainerRow): Trainer {
  return new Trainer({
    id: row.id,
    name: row.name,
    email: row.email,
    city: row.city,
    createdAt: row.created_at,
  });
}

// 23505 = unique_violation no Postgres (corrida entre dois cadastros do mesmo e-mail)
function isUniqueViolation(error: unknown): boolean {
  return (
    typeof error === 'object' &&
    error !== null &&
    (error as { code?: string }).code === '23505'
  );
}

export class PgTrainerRepository implements ITrainerRepository {
  async create(data: NewTrainerData): Promise<Trainer> {
    try {
      const result = await postgresPool.query<TrainerRow>(
        `INSERT INTO trainers (name, email, city)
         VALUES ($1, $2, $3)
         RETURNING ${COLUMNS}`,
        [data.name, data.email, data.city],
      );
      return toEntity(result.rows[0]!);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflitError('Já existe um treinador com esse e-mail');
      }
      throw error;
    }
  }

  async findAll(city?: string): Promise<Trainer[]> {
    const result = city
      ? await postgresPool.query<TrainerRow>(
          `SELECT ${COLUMNS} FROM trainers
           WHERE LOWER(city) = LOWER($1)
           ORDER BY created_at DESC`,
          [city],
        )
      : await postgresPool.query<TrainerRow>(
          `SELECT ${COLUMNS} FROM trainers ORDER BY created_at DESC`,
        );
    return result.rows.map(toEntity);
  }

  async findById(id: string): Promise<Trainer | null> {
    const result = await postgresPool.query<TrainerRow>(
      `SELECT ${COLUMNS} FROM trainers WHERE id = $1`,
      [id],
    );
    const row = result.rows[0];
    return row ? toEntity(row) : null;
  }

  async findByEmail(email: string): Promise<Trainer | null> {
    const result = await postgresPool.query<TrainerRow>(
      `SELECT ${COLUMNS} FROM trainers WHERE email = $1`,
      [email],
    );
    const row = result.rows[0];
    return row ? toEntity(row) : null;
  }

  async update(
    id: string,
    data: Partial<NewTrainerData>,
  ): Promise<Trainer | null> {
    try {
      const result = await postgresPool.query<TrainerRow>(
        `UPDATE trainers
         SET name  = COALESCE($1, name),
             email = COALESCE($2, email),
             city  = COALESCE($3, city)
         WHERE id = $4
         RETURNING ${COLUMNS}`,
        [data.name ?? null, data.email ?? null, data.city ?? null, id],
      );
      const row = result.rows[0];
      return row ? toEntity(row) : null;
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflitError('Já existe um treinador com esse e-mail');
      }
      throw error;
    }
  }

  async delete(id: string): Promise<boolean> {
    const result = await postgresPool.query(
      'DELETE FROM trainers WHERE id = $1',
      [id],
    );
    return (result.rowCount ?? 0) > 0;
  }
}
