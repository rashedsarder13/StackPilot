-- StackPilot PostgreSQL schema draft (production target)
-- MVP currently uses curated TS catalog + .data JSON for results/events.
-- Migrate when ready for multi-operator catalog admin + durable analytics.

CREATE TABLE vendors (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  website TEXT NOT NULL,
  description TEXT NOT NULL,
  logo_url TEXT,
  status TEXT NOT NULL CHECK (status IN ('active', 'paused', 'discontinued', 'unverified')),
  last_verified_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE products (
  id TEXT PRIMARY KEY,
  vendor_id TEXT NOT NULL REFERENCES vendors(id),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  category TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('developer', 'business', 'both')),
  target_segments TEXT[] NOT NULL DEFAULT '{}',
  maturity TEXT NOT NULL,
  setup_complexity TEXT NOT NULL,
  deployment_models TEXT[] NOT NULL DEFAULT '{}',
  description TEXT NOT NULL,
  strengths TEXT[] NOT NULL DEFAULT '{}',
  limitations TEXT[] NOT NULL DEFAULT '{}',
  estimated_monthly_from NUMERIC,
  estimated_monthly_to NUMERIC,
  status TEXT NOT NULL,
  last_verified_at TIMESTAMPTZ NOT NULL
);

CREATE TABLE product_features (
  id BIGSERIAL PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  key TEXT NOT NULL,
  value_json JSONB NOT NULL,
  confidence NUMERIC,
  source_url TEXT,
  verified_at TIMESTAMPTZ
);

CREATE TABLE pricing_plans (
  id TEXT PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  plan TEXT NOT NULL,
  monthly_price NUMERIC,
  annual_price NUMERIC,
  seat_price NUMERIC,
  usage_metric TEXT,
  currency TEXT NOT NULL DEFAULT 'USD',
  notes TEXT
);

CREATE TABLE product_integrations (
  id BIGSERIAL PRIMARY KEY,
  product_id TEXT NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  integrates_with TEXT NOT NULL,
  depth TEXT NOT NULL CHECK (depth IN ('native', 'api', 'zapier'))
);

CREATE TABLE affiliate_programs (
  id TEXT PRIMARY KEY,
  vendor_id TEXT NOT NULL REFERENCES vendors(id),
  network TEXT NOT NULL,
  status TEXT NOT NULL,
  commission_note TEXT,
  cookie_window_note TEXT,
  terms_url TEXT,
  verified_at TIMESTAMPTZ
);

CREATE TABLE affiliate_links (
  id TEXT PRIMARY KEY,
  program_id TEXT NOT NULL REFERENCES affiliate_programs(id) ON DELETE CASCADE,
  destination_url TEXT NOT NULL,
  tracking_url TEXT,
  sub_id_template TEXT,
  active BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE questionnaire_versions (
  id TEXT PRIMARY KEY,
  mode TEXT NOT NULL,
  version TEXT NOT NULL,
  schema_json JSONB NOT NULL,
  active_from TIMESTAMPTZ NOT NULL
);

CREATE TABLE recommendation_sessions (
  id TEXT PRIMARY KEY,
  share_slug TEXT NOT NULL UNIQUE,
  mode TEXT NOT NULL,
  questionnaire_version TEXT NOT NULL,
  profile_json JSONB NOT NULL,
  recommendation_json JSONB NOT NULL,
  catalog_version TEXT NOT NULL,
  rules_version TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE events (
  id TEXT PRIMARY KEY,
  session_id TEXT,
  event_name TEXT NOT NULL,
  tool_id TEXT,
  page TEXT,
  referrer TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_events_name_created ON events(event_name, created_at DESC);
CREATE INDEX idx_affiliate_links_active ON affiliate_links(active);
