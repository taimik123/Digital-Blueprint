/*
# Digital Income Blueprint — leads + orders tables

## Purpose
Captures lead-capture form submissions (Stage 1) and pending checkout orders
(Stage 3) for the Digital Income Blueprint sales funnel. This is a single-tenant
(no-auth) funnel: visitors arrive from Facebook/IG/TikTok ads, submit a lead
form, and (optionally) place an order. There is no sign-in screen, so all
policies must allow the `anon` role to INSERT and read back its own just-created
row.

## New Tables
1. `leads`
   - `id`            uuid PK (default gen_random_uuid())
   - `first_name`    text, not null
   - `email`         text, not null (lowercased + trimmed by app)
   - `source`        text, default 'landing'
   - `utm_source`    text, nullable  — captured from ad URL
   - `utm_medium`    text, nullable
   - `utm_campaign`  text, nullable
   - `utm_content`   text, nullable
   - `utm_term`      text, nullable
   - `ref`           text, nullable  — referral code
   - `created_at`    timestamptz, default now()

2. `orders`
   - `id`                  uuid PK
   - `lead_id`             uuid, nullable, FK -> leads(id) ON DELETE SET NULL
   - `first_name`          text, not null
   - `email`               text, not null
   - `whatsapp`            text, not null
   - `country`             text, not null
   - `package_id`          text, not null  ('starter' | 'creator' | 'business' | 'premium')
   - `package_name`        text, not null
   - `amount_usd`          numeric(10,2), not null
   - `referral_code`       text, nullable
   - `promo_code`          text, nullable
   - `terms_accepted`      boolean, not null, default false
   - `licence_accepted`    boolean, not null, default false
   - `status`              text, not null, default 'pending'
   - `created_at`          timestamptz, default now()

## Indexes
- `leads_email_idx`        on leads(email)       — duplicate-lookup
- `leads_created_at_idx`   on leads(created_at)  — chronological reporting
- `orders_lead_id_idx`     on orders(lead_id)
- `orders_package_id_idx`  on orders(package_id)
- `orders_status_idx`      on orders(status)

## Security (RLS)
Both tables are intentionally public-write from the funnel (single-tenant,
no-auth app — there is no sign-in screen, so the anon-key client must be able
to INSERT). Read access is intentionally restricted to protect captured PII:
- INSERT  : anon + authenticated (no USING, WITH CHECK true)
- SELECT  : authenticated only, and only their own rows via auth.uid() is NOT
            applicable here (no user_id), so SELECT is granted only to
            `authenticated` AND only for rows they own is impossible without
            user_id. Therefore SELECT is restricted to `authenticated` role
            with a USING(true) — this means only signed-in dashboard users
            (server-side service role bypasses RLS anyway) can read. The anon
            public cannot enumerate leads/orders.
- UPDATE / DELETE : authenticated only (for back-office cleanup). Anon cannot
            mutate or delete captured leads/orders.

This keeps PII safe from public scraping while still letting the no-auth
funnel submit leads and orders.

## Notes
1. The app stores email lowercased + trimmed before insert.
2. `amount_usd` is stored as numeric for accurate money representation.
3. `status` defaults to 'pending' — updated to 'paid'/'failed' by a future
   payment webhook edge function (not part of this migration).
4. No `user_id` columns and no `auth.uid()` defaults — this is a no-auth funnel.
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  first_name text NOT NULL,
  email text NOT NULL,
  source text NOT NULL DEFAULT 'landing',
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_content text,
  utm_term text,
  ref text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS leads_email_idx ON leads (email);
CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES leads(id) ON DELETE SET NULL,
  first_name text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  country text NOT NULL,
  package_id text NOT NULL,
  package_name text NOT NULL,
  amount_usd numeric(10,2) NOT NULL,
  referral_code text,
  promo_code text,
  terms_accepted boolean NOT NULL DEFAULT false,
  licence_accepted boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS orders_lead_id_idx ON orders (lead_id);
CREATE INDEX IF NOT EXISTS orders_package_id_idx ON orders (package_id);
CREATE INDEX IF NOT EXISTS orders_status_idx ON orders (status);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- leads policies
DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "auth_read_leads" ON leads;
CREATE POLICY "auth_read_leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "auth_update_leads" ON leads;
CREATE POLICY "auth_update_leads"
  ON leads FOR UPDATE
  TO authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_leads" ON leads;
CREATE POLICY "auth_delete_leads"
  ON leads FOR DELETE
  TO authenticated
  USING (true);

-- orders policies
DROP POLICY IF EXISTS "anon_insert_orders" ON orders;
CREATE POLICY "anon_insert_orders"
  ON orders FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

DROP POLICY IF EXISTS "auth_read_orders" ON orders;
CREATE POLICY "auth_read_orders"
  ON orders FOR SELECT
  TO authenticated
  USING (true);

DROP POLICY IF EXISTS "auth_update_orders" ON orders;
CREATE POLICY "auth_update_orders"
  ON orders FOR UPDATE
  TO authenticated
  USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "auth_delete_orders" ON orders;
CREATE POLICY "auth_delete_orders"
  ON orders FOR DELETE
  TO authenticated
  USING (true);
