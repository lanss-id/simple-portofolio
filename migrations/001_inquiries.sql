BEGIN;

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  locale text NOT NULL CHECK (locale IN ('en', 'id')),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 120),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254),
  company text NOT NULL DEFAULT '' CHECK (char_length(company) <= 160),
  problem text NOT NULL CHECK (char_length(problem) BETWEEN 20 AND 5000),
  service text NOT NULL CHECK (service IN ('business-systems', 'ai-automation', 'continuous-engineering', 'not-sure')),
  budget text NOT NULL DEFAULT '' CHECK (char_length(budget) <= 100),
  timeline text NOT NULL DEFAULT '' CHECK (char_length(timeline) <= 100),
  source text NOT NULL DEFAULT '' CHECK (char_length(source) <= 200),
  medium text NOT NULL DEFAULT '' CHECK (char_length(medium) <= 200),
  campaign text NOT NULL DEFAULT '' CHECK (char_length(campaign) <= 200),
  landing_page text NOT NULL DEFAULT '' CHECK (char_length(landing_page) <= 1000),
  referrer text NOT NULL DEFAULT '' CHECK (char_length(referrer) <= 1000),
  content_hash char(64) NOT NULL,
  consent_at timestamptz NOT NULL
);

CREATE INDEX IF NOT EXISTS inquiries_created_at_idx ON inquiries (created_at DESC);

CREATE TABLE IF NOT EXISTS inquiry_rate_limits (
  client_hash char(64) PRIMARY KEY,
  window_started_at timestamptz NOT NULL,
  attempts integer NOT NULL CHECK (attempts BETWEEN 1 AND 5)
);

COMMIT;
