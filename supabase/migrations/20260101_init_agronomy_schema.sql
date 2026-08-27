-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USERS PROFILE TABLE (Linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    phone TEXT,
    organization TEXT,
    role TEXT CHECK (role IN ('farmer', 'agronomist', 'researcher', 'admin')) DEFAULT 'farmer',
    unit_preference TEXT CHECK (unit_preference IN ('metric', 'imperial')) DEFAULT 'metric',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. FARMS / LAND PARCELS TABLE
CREATE TABLE IF NOT EXISTS public.farms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    area NUMERIC(10, 2) NOT NULL,
    area_unit TEXT CHECK (area_unit IN ('acres', 'hectares')) DEFAULT 'acres',
    latitude NUMERIC(10, 7) NOT NULL,
    longitude NUMERIC(10, 7) NOT NULL,
    elevation_meters NUMERIC(8, 2),
    soil_type TEXT NOT NULL,
    soil_ph NUMERIC(4, 2) CHECK (soil_ph BETWEEN 0 AND 14),
    organic_carbon_percent NUMERIC(5, 2),
    nitrogen_ppm NUMERIC(8, 2),
    phosphorus_ppm NUMERIC(8, 2),
    potassium_ppm NUMERIC(8, 2),
    electrical_conductivity NUMERIC(6, 2),
    irrigation_source TEXT NOT NULL,
    water_quality TEXT DEFAULT 'fresh',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. CROP ADVISORIES TABLE
CREATE TABLE IF NOT EXISTS public.advisories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    farm_id UUID NOT NULL REFERENCES public.farms(id) ON DELETE CASCADE,
    season TEXT NOT NULL,
    intended_crop TEXT,
    farming_objective TEXT NOT NULL,
    budget_allocated NUMERIC(12, 2),
    currency TEXT DEFAULT 'USD',
    raw_prompt_payload JSONB NOT NULL,
    advisory_response JSONB NOT NULL,
    overall_suitability_score NUMERIC(5, 2),
    status TEXT CHECK (status IN ('draft', 'completed', 'failed')) DEFAULT 'completed',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. ADVISORY ACTIVITY LOGS / AUDIT
CREATE TABLE IF NOT EXISTS public.advisory_audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    advisory_id UUID REFERENCES public.advisories(id) ON DELETE SET NULL,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
    action TEXT NOT NULL,
    execution_time_ms INTEGER NOT NULL,
    model_name TEXT NOT NULL,
    prompt_tokens INTEGER,
    completion_tokens INTEGER,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for high performance
CREATE INDEX IF NOT EXISTS idx_farms_user_id ON public.farms(user_id);
CREATE INDEX IF NOT EXISTS idx_advisories_user_id ON public.advisories(user_id);
CREATE INDEX IF NOT EXISTS idx_advisories_farm_id ON public.advisories(farm_id);
CREATE INDEX IF NOT EXISTS idx_advisories_created_at ON public.advisories(created_at DESC);

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.farms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advisories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.advisory_audit_logs ENABLE ROW LEVEL SECURITY;

-- PROFILES POLICIES
DO $$ BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view own profile') THEN
        CREATE POLICY "Users can view own profile" ON public.profiles FOR SELECT USING (auth.uid() = id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can update own profile') THEN
        CREATE POLICY "Users can update own profile" ON public.profiles FOR UPDATE USING (auth.uid() = id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can insert own profile') THEN
        CREATE POLICY "Users can insert own profile" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
    END IF;

    -- FARMS POLICIES
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can select own farms') THEN
        CREATE POLICY "Users can select own farms" ON public.farms FOR SELECT USING (auth.uid() = user_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can insert own farms') THEN
        CREATE POLICY "Users can insert own farms" ON public.farms FOR INSERT WITH CHECK (auth.uid() = user_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can update own farms') THEN
        CREATE POLICY "Users can update own farms" ON public.farms FOR UPDATE USING (auth.uid() = user_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can delete own farms') THEN
        CREATE POLICY "Users can delete own farms" ON public.farms FOR DELETE USING (auth.uid() = user_id);
    END IF;

    -- ADVISORIES POLICIES
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view own advisories') THEN
        CREATE POLICY "Users can view own advisories" ON public.advisories FOR SELECT USING (auth.uid() = user_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can create own advisories') THEN
        CREATE POLICY "Users can create own advisories" ON public.advisories FOR INSERT WITH CHECK (auth.uid() = user_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can delete own advisories') THEN
        CREATE POLICY "Users can delete own advisories" ON public.advisories FOR DELETE USING (auth.uid() = user_id);
    END IF;

    -- AUDIT LOGS POLICIES
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Users can view own audit logs') THEN
        CREATE POLICY "Users can view own audit logs" ON public.advisory_audit_logs FOR SELECT USING (auth.uid() = user_id);
    END IF;
    IF NOT EXISTS (SELECT 1 FROM pg_policies WHERE policyname = 'Service role can insert audit logs') THEN
        CREATE POLICY "Service role can insert audit logs" ON public.advisory_audit_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
    END IF;
END $$;
