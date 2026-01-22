/*
  # Add Missing Indexes for Foreign Keys
  
  1. Performance Improvements
    - Adds indexes on all foreign key columns that were missing covering indexes
    - Improves query performance for joins and foreign key lookups
  
  2. Tables Affected
    - challenge_participants: user_id
    - challenges: created_by
    - chat_rooms: created_by
    - doctor_appointments: user_id
    - exercise_logs: exercise_id
    - foods: created_by
    - groups: created_by
    - meal_entries: food_id, meal_plan_id
    - meal_plans: user_id
    - messages: sender_id
    - user_packages: coach_id, package_id, user_id
    - workout_plans: user_id
  
  3. Notes
    - These indexes will significantly improve query performance for foreign key lookups
    - All indexes use IF NOT EXISTS to prevent errors on re-run
*/

-- challenge_participants indexes
CREATE INDEX IF NOT EXISTS idx_challenge_participants_user_id 
ON challenge_participants(user_id);

-- challenges indexes
CREATE INDEX IF NOT EXISTS idx_challenges_created_by 
ON challenges(created_by);

-- chat_rooms indexes
CREATE INDEX IF NOT EXISTS idx_chat_rooms_created_by 
ON chat_rooms(created_by);

-- doctor_appointments indexes
CREATE INDEX IF NOT EXISTS idx_doctor_appointments_user_id 
ON doctor_appointments(user_id);

-- exercise_logs indexes
CREATE INDEX IF NOT EXISTS idx_exercise_logs_exercise_id 
ON exercise_logs(exercise_id);

-- foods indexes
CREATE INDEX IF NOT EXISTS idx_foods_created_by 
ON foods(created_by);

-- groups indexes
CREATE INDEX IF NOT EXISTS idx_groups_created_by 
ON groups(created_by);

-- meal_entries indexes
CREATE INDEX IF NOT EXISTS idx_meal_entries_food_id 
ON meal_entries(food_id);

CREATE INDEX IF NOT EXISTS idx_meal_entries_meal_plan_id 
ON meal_entries(meal_plan_id);

-- meal_plans indexes
CREATE INDEX IF NOT EXISTS idx_meal_plans_user_id 
ON meal_plans(user_id);

-- messages indexes
CREATE INDEX IF NOT EXISTS idx_messages_sender_id 
ON messages(sender_id);

-- user_packages indexes
CREATE INDEX IF NOT EXISTS idx_user_packages_coach_id 
ON user_packages(coach_id);

CREATE INDEX IF NOT EXISTS idx_user_packages_package_id 
ON user_packages(package_id);

CREATE INDEX IF NOT EXISTS idx_user_packages_user_id 
ON user_packages(user_id);

-- workout_plans indexes
CREATE INDEX IF NOT EXISTS idx_workout_plans_user_id 
ON workout_plans(user_id);
