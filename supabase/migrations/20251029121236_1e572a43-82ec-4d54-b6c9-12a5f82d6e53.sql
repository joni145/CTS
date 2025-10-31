-- Fix function search path for security
CREATE OR REPLACE FUNCTION public.generate_roll_number()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_roll_number TEXT;
BEGIN
  new_roll_number := 'CTS' || TO_CHAR(NOW(), 'YYYY') || LPAD(FLOOR(RANDOM() * 999999)::TEXT, 6, '0');
  RETURN new_roll_number;
END;
$$;

CREATE OR REPLACE FUNCTION public.generate_challan_number()
RETURNS TEXT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_challan_number TEXT;
BEGIN
  new_challan_number := 'CH' || TO_CHAR(NOW(), 'YYYYMMDD') || LPAD(FLOOR(RANDOM() * 9999)::TEXT, 4, '0');
  RETURN new_challan_number;
END;
$$;