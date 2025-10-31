-- Create tests table for available test posts
CREATE TABLE public.tests (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  department TEXT NOT NULL,
  category TEXT NOT NULL,
  total_posts INTEGER NOT NULL,
  application_fee INTEGER NOT NULL,
  last_date DATE NOT NULL,
  description TEXT,
  status TEXT DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create applications table
CREATE TABLE public.applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  test_id UUID NOT NULL REFERENCES public.tests(id) ON DELETE CASCADE,
  application_type TEXT NOT NULL CHECK (application_type IN ('online', 'offline')),
  roll_number TEXT UNIQUE,
  challan_number TEXT,
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'verified')),
  application_status TEXT DEFAULT 'submitted' CHECK (application_status IN ('submitted', 'under_review', 'approved', 'rejected')),
  result_status TEXT DEFAULT 'pending' CHECK (result_status IN ('pending', 'announced')),
  obtained_marks INTEGER,
  total_marks INTEGER,
  percentage DECIMAL(5,2),
  rank INTEGER,
  result TEXT CHECK (result IN ('qualified', 'not_qualified')),
  submitted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.applications ENABLE ROW LEVEL SECURITY;

-- RLS Policies for tests (public read access)
CREATE POLICY "Anyone can view active tests"
ON public.tests
FOR SELECT
USING (status = 'active');

-- RLS Policies for applications (users can only see their own)
CREATE POLICY "Users can view their own applications"
ON public.applications
FOR SELECT
USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own applications"
ON public.applications
FOR INSERT
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own applications"
ON public.applications
FOR UPDATE
USING (auth.uid() = user_id);

-- Add new columns to profiles table for complete NTS-style profile
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS father_name TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS date_of_birth DATE;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS gender TEXT CHECK (gender IN ('male', 'female', 'other'));
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS address TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS city TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS province TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS postal_code TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS qualification TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS institution TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS profile_picture_url TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS profile_completed BOOLEAN DEFAULT false;

-- Insert some sample tests
INSERT INTO public.tests (title, department, category, total_posts, application_fee, last_date, description) VALUES
('Junior Clerk', 'Education Department', 'Clerical', 50, 500, '2025-02-28', 'Junior Clerk positions in Education Department'),
('Assistant Engineer', 'Public Works Department', 'Engineering', 20, 800, '2025-03-15', 'Assistant Engineer positions for civil engineering'),
('Data Entry Operator', 'Health Department', 'Clerical', 30, 400, '2025-02-20', 'Data Entry Operator positions in Health Department'),
('School Teacher', 'Education Department', 'Teaching', 100, 600, '2025-03-31', 'Primary School Teacher positions'),
('Lab Technician', 'Health Department', 'Technical', 25, 550, '2025-03-10', 'Medical Lab Technician positions');

-- Function to generate roll number
CREATE OR REPLACE FUNCTION public.generate_roll_number()
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
  new_roll_number TEXT;
BEGIN
  new_roll_number := 'CTS' || TO_CHAR(NOW(), 'YYYY') || LPAD(FLOOR(RANDOM() * 999999)::TEXT, 6, '0');
  RETURN new_roll_number;
END;
$$;

-- Function to generate challan number
CREATE OR REPLACE FUNCTION public.generate_challan_number()
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
  new_challan_number TEXT;
BEGIN
  new_challan_number := 'CH' || TO_CHAR(NOW(), 'YYYYMMDD') || LPAD(FLOOR(RANDOM() * 9999)::TEXT, 4, '0');
  RETURN new_challan_number;
END;
$$;