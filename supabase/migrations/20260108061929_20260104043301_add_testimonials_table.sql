/*
  # Add Testimonials Table

  1. New Tables
    - `testimonials` - Client reviews and success stories
      - `id` (uuid, primary key)
      - `client_name` (text)
      - `client_photo_url` (text)
      - `rating` (numeric)
      - `review_text` (text)
      - `transformation_before_url` (text, optional)
      - `transformation_after_url` (text, optional)
      - `weight_lost_kg` (numeric, optional)
      - `is_featured` (boolean)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on testimonials table
    - Public read access for all authenticated users
    - Only admins can insert/update (for now, we'll allow all authenticated users to read)
*/

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_name text NOT NULL,
  client_photo_url text NOT NULL,
  rating numeric(2,1) CHECK (rating >= 0 AND rating <= 5) DEFAULT 5.0,
  review_text text NOT NULL,
  transformation_before_url text,
  transformation_after_url text,
  weight_lost_kg numeric(5,2),
  duration_months integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view testimonials"
  ON testimonials FOR SELECT
  TO authenticated
  USING (true);

CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON testimonials(is_featured);
CREATE INDEX IF NOT EXISTS idx_testimonials_created ON testimonials(created_at DESC);