/*
  # Add Payment Fields to Doctor Appointments

  1. Changes
    - Add `payment_method` column (text) to track payment type (upi, card, etc.)
    - Add `payment_status` column (text) to track payment status (pending, completed, failed)
  
  2. Security
    - No changes to RLS policies needed
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'doctor_appointments' AND column_name = 'payment_method'
  ) THEN
    ALTER TABLE doctor_appointments ADD COLUMN payment_method text DEFAULT 'upi';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'doctor_appointments' AND column_name = 'payment_status'
  ) THEN
    ALTER TABLE doctor_appointments ADD COLUMN payment_status text DEFAULT 'pending' CHECK (payment_status IN ('pending', 'completed', 'failed'));
  END IF;
END $$;
