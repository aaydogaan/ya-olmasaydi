-- Herkese açık öneri panosundaki oylar: ziyaretçi başına bir konuya tek oy.
CREATE TABLE IF NOT EXISTS suggestion_votes (
  suggestion_id BIGINT NOT NULL REFERENCES topic_suggestions (id) ON DELETE CASCADE,
  voter_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (suggestion_id, voter_hash)
);
