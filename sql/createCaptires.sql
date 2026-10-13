CREATE TABLE IF NOT EXISTS captures (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trainer_id       UUID NOT NULL REFERENCES trainers(id) ON DELETE CASCADE,
  pokeapi_id       INTEGER NOT NULL,
  name             VARCHAR(100) NOT NULL,
  image_url        TEXT,
  types            TEXT[] NOT NULL,
  hp               INTEGER NOT NULL,
  attack           INTEGER NOT NULL,
  defense          INTEGER NOT NULL,
  special_attack   INTEGER NOT NULL,
  special_defense  INTEGER NOT NULL,
  speed            INTEGER NOT NULL,
  is_active        BOOLEAN NOT NULL DEFAULT TRUE,
  captured_at      TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS captures_trainer_id_idx ON captures(trainer_id);