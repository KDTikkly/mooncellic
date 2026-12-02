CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL,
  plan TEXT NOT NULL DEFAULT '同行' CHECK (plan IN ('免费版', '轻行', '同行', '定制')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS autopay_agreements (
  id TEXT PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  channel TEXT NOT NULL CHECK (channel IN ('wechat', 'alipay')),
  single_limit NUMERIC(10, 2) NOT NULL DEFAULT 1000,
  auth_method TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'ACTIVE',
  signed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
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
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
