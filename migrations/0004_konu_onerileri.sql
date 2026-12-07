-- "Sıra sende" kutusundan gelen konu önerileri. Aynı konu tekrar önerilince
-- yeni satır açılmaz, sayaç artar; böylece en çok istenen konular öne çıkar.
CREATE TABLE IF NOT EXISTS topic_suggestions (
  id BIGSERIAL PRIMARY KEY,
  topic TEXT NOT NULL,
  topic_key TEXT NOT NULL UNIQUE,
  votes INTEGER NOT NULL DEFAULT 1,
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'planned', 'done', 'rejected')),
  ip_hash TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  last_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_topic_suggestions_status ON topic_suggestions (status, votes DESC);
