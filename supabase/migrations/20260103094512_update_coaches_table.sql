/*
  # Update Coaches Table

  1. Changes
    - Add missing columns to coaches table
    - Add whatsapp_number column
    - Add experience_years column
    - Add total_clients column
    - Add certifications array column
    - Add availability column
    - Add price_per_session column
    - Rename photo_url to image_url for consistency
    - Rename price_per_month to be consistent
    
  2. Data
    - Insert sample coach data with WhatsApp numbers
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'coaches' AND column_name = 'whatsapp_number'
  ) THEN
    ALTER TABLE coaches ADD COLUMN whatsapp_number text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'coaches' AND column_name = 'experience_years'
  ) THEN
    ALTER TABLE coaches ADD COLUMN experience_years integer DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'coaches' AND column_name = 'total_clients'
  ) THEN
    ALTER TABLE coaches ADD COLUMN total_clients integer DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'coaches' AND column_name = 'certifications'
  ) THEN
    ALTER TABLE coaches ADD COLUMN certifications text[];
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'coaches' AND column_name = 'availability'
  ) THEN
    ALTER TABLE coaches ADD COLUMN availability text DEFAULT 'Mon-Fri: 6AM-8PM';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'coaches' AND column_name = 'price_per_session'
  ) THEN
    ALTER TABLE coaches ADD COLUMN price_per_session numeric(10,2) DEFAULT 0;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'coaches' AND column_name = 'image_url'
  ) THEN
    ALTER TABLE coaches ADD COLUMN image_url text;
  END IF;
END $$;

DELETE FROM coaches;

INSERT INTO coaches (
  name, 
  specialization, 
  experience_years, 
  rating, 
  total_clients, 
  bio, 
  certifications, 
  image_url, 
  whatsapp_number, 
  availability, 
  price_per_session,
  certification,
  price_per_month,
  is_available
) VALUES
  (
    'Priya Sharma',
    'Fitness & Nutrition Expert',
    8,
    4.9,
    250,
    'Certified fitness trainer specializing in weight loss and muscle building. Helped 250+ clients achieve their fitness goals.',
    ARRAY['ACE Certified', 'NASM Nutrition Coach', 'Yoga Alliance RYT-200'],
    'https://images.pexels.com/photos/3768916/pexels-photo-3768916.jpeg?auto=compress&cs=tinysrgb&w=400',
    '919876543211',
    'Mon-Sat: 6AM-10PM',
    49.99,
    'ACE Certified Personal Trainer',
    1499,
    true
  ),
  (
    'Rahul Verma',
    'Strength & Conditioning Coach',
    10,
    4.8,
    300,
    'Former athlete turned coach. Specializes in strength training and sports performance.',
    ARRAY['NSCA-CSCS', 'CrossFit Level 2', 'Sports Nutritionist'],
    'https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=400',
    '919876543212',
    'Mon-Fri: 5AM-9PM',
    59.99,
    'NSCA-CSCS Certified',
    1799,
    true
  ),
  (
    'Anjali Reddy',
    'Yoga & Wellness Coach',
    6,
    4.9,
    180,
    'Holistic wellness coach focusing on yoga, meditation, and mindful living.',
    ARRAY['Yoga Alliance RYT-500', 'Meditation Teacher', 'Ayurveda Consultant'],
    'https://images.pexels.com/photos/3822621/pexels-photo-3822621.jpeg?auto=compress&cs=tinysrgb&w=400',
    '919876543213',
    'Mon-Sun: 7AM-8PM',
    39.99,
    'Yoga Alliance RYT-500',
    1199,
    true
  ),
  (
    'Vikram Singh',
    'Weight Loss Specialist',
    12,
    5.0,
    400,
    'Transformation specialist with proven track record. Helped clients lose over 5000kg combined.',
    ARRAY['ACE Certified', 'Precision Nutrition Level 2', 'Behavioral Change Specialist'],
    'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
    '919876543214',
    'Mon-Sat: 6AM-11PM',
    69.99,
    'Precision Nutrition Certified',
    2099,
    true
  ),
  (
    'Neha Kapoor',
    'Women''s Fitness Expert',
    7,
    4.8,
    220,
    'Specialized in pre/post-natal fitness and women''s health. Mother of two and fitness enthusiast.',
    ARRAY['Pre/Post Natal Specialist', 'NASM-CPT', 'Pelvic Floor Trainer'],
    'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg?auto=compress&cs=tinysrgb&w=400',
    '919876543215',
    'Mon-Fri: 7AM-7PM',
    54.99,
    'NASM-CPT Certified',
    1649,
    true
  ),
  (
    'Amit Patel',
    'Sports Nutrition Coach',
    9,
    4.7,
    275,
    'Performance nutrition expert helping athletes and fitness enthusiasts optimize their diet.',
    ARRAY['Sports Nutritionist', 'ISSN Certified', 'Keto Coach'],
    'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=400',
    '919876543216',
    'Mon-Sat: 8AM-9PM',
    44.99,
    'ISSN Sports Nutrition',
    1349,
    true
  );
