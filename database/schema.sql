-- MedPredict – PostgreSQL Schema
-- Run this to initialise the database from scratch.
-- Alternatively, use: npm run db:push   (requires DATABASE_URL env var)

-- ─── Predictions history table ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS predictions (
  id          SERIAL PRIMARY KEY,
  disease     TEXT    NOT NULL,          -- 'diabetes' | 'heart' | 'parkinsons'
  input_data  JSONB   NOT NULL,          -- raw form values submitted by user
  result      TEXT    NOT NULL,          -- human-readable prediction label
  confidence  NUMERIC NOT NULL,          -- 0–100 (stored without % sign)
  created_at  TIMESTAMP DEFAULT NOW()
);

-- Optional: index for fast lookups by disease type
CREATE INDEX IF NOT EXISTS idx_predictions_disease ON predictions (disease);
CREATE INDEX IF NOT EXISTS idx_predictions_created  ON predictions (created_at DESC);
