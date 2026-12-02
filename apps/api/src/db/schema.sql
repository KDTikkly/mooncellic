-- Mooncellic PostgreSQL 16 Schema

CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL,
  wechat_openid TEXT UNIQUE,
  email TEXT UNIQUE,
  plan TEXT NOT NULL DEFAULT '同行' CHECK (plan IN ('免费版', '轻行', '同行', '定制')),
  locale TEXT NOT NULL DEFAULT 'zh',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS trips (
  id TEXT PRIMARY KEY,
  owner_id UUID REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  dates TEXT NOT NULL,
  currency TEXT NOT NULL DEFAULT 'CNY',
  hotel_total NUMERIC(10, 2) NOT NULL DEFAULT 0,
  extra_hotel_by_owner NUMERIC(10, 2) NOT NULL DEFAULT 0,
  payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS autopay_agreements (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  channel TEXT NOT NULL CHECK (channel IN ('wechat', 'alipay')),
  single_limit NUMERIC(10, 2) NOT NULL DEFAULT 1000,
  auth_method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ACTIVE' CHECK (status IN ('ACTIVE', 'REVOKED')),
  signed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  revoked_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS wallet_card_tokens (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  brand TEXT NOT NULL,
  holder_name TEXT NOT NULL,
  last4 CHAR(4) NOT NULL,
  virtual_last4 CHAR(4) NOT NULL,
  expiry TEXT NOT NULL,
  single_limit NUMERIC(10, 2) NOT NULL DEFAULT 3000,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  frozen BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
