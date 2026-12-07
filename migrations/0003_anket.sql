-- Yazı sonu mini anketi: her yazıda tek soru, ziyaretçi başına tek oy.
CREATE TABLE IF NOT EXISTS poll_votes (
  id BIGSERIAL PRIMARY KEY,
  post_slug TEXT NOT NULL,
  choice SMALLINT NOT NULL CHECK (choice BETWEEN 0 AND 4),
  voter_hash TEXT NOT NULL,
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (post_slug, voter_hash)
);
CREATE INDEX IF NOT EXISTS idx_poll_votes_post ON poll_votes (post_slug);
