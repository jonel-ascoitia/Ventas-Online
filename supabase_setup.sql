-- =========================================
-- Product $Peru — Supabase Database Setup
-- (Public Admin Version — No Login Required)
-- =========================================

-- ============ LEADS TABLE ============
CREATE TABLE IF NOT EXISTS public.leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  country TEXT NOT NULL,
  product TEXT NOT NULL,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  referrer TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============ PAYMENTS TABLE ============
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id), -- Optional
  customer_email TEXT,
  customer_name TEXT,
  stripe_session_id TEXT,
  amount NUMERIC(10, 2),
  currency TEXT DEFAULT 'USD',
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============ ENABLE ROW LEVEL SECURITY ============
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

-- ============ RLS POLICIES (PUBLIC ACCESS) ============

-- Allow ANYONE to INSERT, SELECT leads
CREATE POLICY "Public leads access"
  ON public.leads
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

-- Allow ANYONE to INSERT, SELECT payments
CREATE POLICY "Public payments access"
  ON public.payments
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

-- ============ INDEXES FOR PERFORMANCE ============
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_country ON public.leads (country);
CREATE INDEX IF NOT EXISTS idx_payments_customer_email ON public.payments (customer_email);
CREATE INDEX IF NOT EXISTS idx_payments_status ON public.payments (status);
