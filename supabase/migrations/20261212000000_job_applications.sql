-- Job applications from the /jobs pages.
-- Visitors may only INSERT (no read, update or delete). The admin panel reads and manages
-- applications through the admin-applications edge function, which uses the service role.

CREATE TABLE IF NOT EXISTS public.job_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_slug TEXT NOT NULL,
  job_title TEXT NOT NULL,
  name TEXT NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 100),
  phone TEXT NOT NULL CHECK (phone ~ '^\+91[6-9][0-9]{9}$'),
  email TEXT CHECK (email IS NULL OR char_length(email) <= 200),
  city TEXT CHECK (city IS NULL OR char_length(city) <= 100),
  experience_years NUMERIC(4,1) CHECK (experience_years IS NULL OR experience_years BETWEEN 0 AND 60),
  message TEXT CHECK (message IS NULL OR char_length(message) <= 2000),
  -- Path inside the private "resumes" bucket, if a resume was attached.
  resume_path TEXT CHECK (resume_path IS NULL OR resume_path ~ '^[0-9a-f-]{36}/[^/]{1,200}$'),
  resume_name TEXT CHECK (resume_name IS NULL OR char_length(resume_name) <= 200),
  -- What the browser-side parser read from the resume: text excerpt, email, skills, education, etc.
  resume_parsed JSONB CHECK (resume_parsed IS NULL OR pg_column_size(resume_parsed) <= 60000),
  source TEXT CHECK (source IS NULL OR char_length(source) <= 200),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'shortlisted', 'interview', 'hired', 'rejected')),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_job_applications_created ON public.job_applications (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_job_applications_job ON public.job_applications (job_slug);

ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can apply" ON public.job_applications;
CREATE POLICY "Anyone can apply"
  ON public.job_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'new' AND notes IS NULL);

DROP TRIGGER IF EXISTS update_job_applications_updated_at ON public.job_applications;
CREATE TRIGGER update_job_applications_updated_at
  BEFORE UPDATE ON public.job_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Private bucket for resumes: 5 MB, PDF / Word / images only.
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'resumes',
  'resumes',
  false,
  5242880,
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'image/jpeg',
    'image/png',
    'image/webp'
  ]
)
ON CONFLICT (id) DO UPDATE
  SET public = false, file_size_limit = EXCLUDED.file_size_limit, allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Visitors may upload a new file into the bucket, never read, list, overwrite or delete.
DROP POLICY IF EXISTS "Applicants can upload resumes" ON storage.objects;
CREATE POLICY "Applicants can upload resumes"
  ON storage.objects
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (bucket_id = 'resumes');
