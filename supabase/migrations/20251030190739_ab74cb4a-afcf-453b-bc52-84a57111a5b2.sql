-- Add additional fields to profiles table for CTS-style application form

ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS test_center_location text,
ADD COLUMN IF NOT EXISTS permanent_address text,
ADD COLUMN IF NOT EXISTS permanent_city text,
ADD COLUMN IF NOT EXISTS permanent_district text,
ADD COLUMN IF NOT EXISTS postal_district text,
ADD COLUMN IF NOT EXISTS office_phone text,
ADD COLUMN IF NOT EXISTS residence_phone text,
ADD COLUMN IF NOT EXISTS mobile_phone text,
ADD COLUMN IF NOT EXISTS is_government_servant boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS government_service_years integer,
ADD COLUMN IF NOT EXISTS is_disabled boolean DEFAULT false,
ADD COLUMN IF NOT EXISTS disability_nature text,
ADD COLUMN IF NOT EXISTS religion text,
ADD COLUMN IF NOT EXISTS fluent_in_english boolean,
ADD COLUMN IF NOT EXISTS domicile_province text,
ADD COLUMN IF NOT EXISTS academic_records jsonb DEFAULT '[]'::jsonb;