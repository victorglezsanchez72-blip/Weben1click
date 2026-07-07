
CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  business_name text NOT NULL,
  business_type text NOT NULL,
  contact_name text NOT NULL,
  contact_phone text NOT NULL,
  contact_email text NOT NULL,
  email_sent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

GRANT INSERT ON public.leads TO anon, authenticated;
GRANT ALL ON public.leads TO service_role;

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit a lead"
  ON public.leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    length(business_name) BETWEEN 1 AND 200
    AND length(business_type) BETWEEN 1 AND 200
    AND length(contact_name) BETWEEN 1 AND 200
    AND length(contact_phone) BETWEEN 3 AND 40
    AND length(contact_email) BETWEEN 3 AND 200
    AND contact_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  );
