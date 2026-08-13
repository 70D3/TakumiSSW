-- SQL Migration for TakumiSSW LMS
-- 1. Create Role Enum
CREATE TYPE user_role AS ENUM ('member', 'admin');

-- 2. Master Allowed Users (Whitelist Registrasi)
CREATE TABLE IF NOT EXISTS master_allowed_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id_code TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  note TEXT,
  is_registered BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Profiles Table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY,
  user_id_code TEXT UNIQUE REFERENCES master_allowed_users(user_id_code) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role user_role DEFAULT 'member',
  target_exam_date DATE,
  is_premium BOOLEAN DEFAULT FALSE,
  current_streak INT DEFAULT 0,
  last_study_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Course Modules
CREATE TABLE IF NOT EXISTS modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL, -- 'K3', '5S', 'MACHINING', 'WELDING', 'DRAWING'
  description TEXT,
  level TEXT DEFAULT 'N3-N2',
  order_index INT NOT NULL,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Flashcards
CREATE TABLE IF NOT EXISTS flashcards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID REFERENCES modules(id) ON DELETE CASCADE,
  kanji TEXT NOT NULL,
  furigana TEXT NOT NULL,
  indonesian_meaning TEXT NOT NULL,
  sample_sentence_jp TEXT,
  sample_sentence_id TEXT,
  audio_url TEXT,
  image_url TEXT
);

-- 6. User Flashcard Progress (SRS State)
CREATE TABLE IF NOT EXISTS user_flashcard_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  flashcard_id UUID REFERENCES flashcards(id) ON DELETE CASCADE,
  box_level INT DEFAULT 1, -- Leitner Box 1..5
  next_review_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_reviewed_at TIMESTAMP WITH TIME ZONE,
  UNIQUE(user_id, flashcard_id)
);

-- 7. CBT Exams & Questions
CREATE TABLE IF NOT EXISTS cbt_exams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  duration_minutes INT DEFAULT 60,
  pass_grade_percentage INT DEFAULT 65,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cbt_exam_id UUID REFERENCES cbt_exams(id) ON DELETE CASCADE,
  module_category TEXT NOT NULL,
  question_text TEXT NOT NULL,
  image_url TEXT,
  audio_url TEXT,
  options JSONB NOT NULL,
  correct_option_id TEXT NOT NULL,
  explanation TEXT NOT NULL,
  explanation_kanji JSONB
);

-- 8. Exam Attempts & Results
CREATE TABLE IF NOT EXISTS cbt_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  cbt_exam_id UUID REFERENCES cbt_exams(id) ON DELETE CASCADE,
  score INT NOT NULL,
  is_passed BOOLEAN NOT NULL,
  category_scores JSONB NOT NULL,
  user_answers JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Initial Master UserID Seed Data
INSERT INTO master_allowed_users (user_id_code, full_name, note) VALUES
  ('TG2-2026-001', 'Budi Santoso', 'Peserta Batch 1'),
  ('TG2-2026-002', 'Siti Rahma', 'Peserta Batch 1'),
  ('TG2-ADMIN-01', 'Admin Utama', 'Akun Administrator LMS')
ON CONFLICT (user_id_code) DO NOTHING;
