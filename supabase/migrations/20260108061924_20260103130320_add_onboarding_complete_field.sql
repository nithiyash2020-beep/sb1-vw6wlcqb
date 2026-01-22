/*
  # Add Onboarding Complete Field

  1. Changes
    - Add `onboarding_completed` boolean field to user_profiles table
    - Defaults to false for new users
    - Set to true after completing onboarding flow

  2. Purpose
    - Track whether user has completed initial onboarding
    - Redirect new users to onboarding screen after signup/login
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'user_profiles' AND column_name = 'onboarding_completed'
  ) THEN
    ALTER TABLE user_profiles ADD COLUMN onboarding_completed boolean DEFAULT false;
  END IF;
END $$;