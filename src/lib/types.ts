export type UserRole = 'member' | 'admin';

export interface MasterAllowedUser {
  id: string;
  user_id_code: string;
  full_name: string;
  note?: string;
  is_registered: boolean;
  created_at: string;
}

export interface Profile {
  id: string;
  user_id_code: string;
  full_name: string;
  role: UserRole;
  target_exam_date?: string;
  is_premium: boolean;
  current_streak: number;
  last_study_date?: string;
  created_at: string;
}

export interface CourseModule {
  id: string;
  title: string;
  category: 'K3' | '5S' | 'MACHINING' | 'WELDING' | 'DRAWING';
  description: string;
  level: string;
  order_index: number;
  icon?: string;
  created_at: string;
}

export interface Flashcard {
  id: string;
  module_id: string;
  kanji: string;
  furigana: string;
  indonesian_meaning: string;
  sample_sentence_jp?: string;
  sample_sentence_id?: string;
  audio_url?: string;
  image_url?: string;
}

export interface UserFlashcardProgress {
  id: string;
  user_id: string;
  flashcard_id: string;
  box_level: number; // 1 to 5
  next_review_at: string;
  last_reviewed_at?: string;
}

export interface QuestionOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface KanjiBreakdown {
  kanji: string;
  furigana: string;
  meaning: string;
}

export interface Question {
  id: string;
  cbt_exam_id: string;
  module_category: 'K3' | '5S' | 'MACHINING' | 'WELDING' | 'DRAWING';
  question_text: string;
  image_url?: string;
  audio_url?: string;
  options: QuestionOption[];
  correct_option_id: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  explanation_kanji?: KanjiBreakdown[];
}

export interface CBTExam {
  id: string;
  title: string;
  duration_minutes: number;
  pass_grade_percentage: number;
  description?: string;
  created_at: string;
}

export interface CategoryScore {
  [category: string]: number; // e.g. {"K3": 80, "MACHINING": 60}
}

export interface UserAnswers {
  [questionId: string]: string; // e.g. {"q1": "B", "q2": "A"}
}

export interface CBTAttempt {
  id: string;
  user_id: string;
  cbt_exam_id: string;
  score: number;
  is_passed: boolean;
  category_scores: CategoryScore;
  user_answers: UserAnswers;
  created_at: string;
}
