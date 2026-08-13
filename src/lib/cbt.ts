import { Question, QuestionOption, CategoryScore } from './types';

/**
 * Fisher-Yates Array Shuffling
 */
export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Format Seconds into MM:SS
 */
export function formatTimerSeconds(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface CBTCalculationResult {
  score: number;
  isPassed: boolean;
  correctCount: number;
  totalCount: number;
  categoryScores: CategoryScore;
}

/**
 * Calculate CBT Exam Results & Category Breakdown
 */
export function calculateCBTScore(
  questions: Question[],
  userAnswers: Record<string, string>,
  passGradePercentage: number = 65
): CBTCalculationResult {
  let correctCount = 0;
  const categoryStats: Record<string, { correct: number; total: number }> = {};

  questions.forEach((q) => {
    const cat = q.module_category;
    if (!categoryStats[cat]) {
      categoryStats[cat] = { correct: 0, total: 0 };
    }
    categoryStats[cat].total += 1;

    const userChoice = userAnswers[q.id];
    if (userChoice && userChoice === q.correct_option_id) {
      correctCount += 1;
      categoryStats[cat].correct += 1;
    }
  });

  const totalCount = questions.length || 1;
  const score = Math.round((correctCount / totalCount) * 100);
  const isPassed = score >= passGradePercentage;

  const categoryScores: CategoryScore = {};
  Object.keys(categoryStats).forEach((cat) => {
    const { correct, total } = categoryStats[cat];
    categoryScores[cat] = Math.round((correct / (total || 1)) * 100);
  });

  return {
    score,
    isPassed,
    correctCount,
    totalCount,
    categoryScores
  };
}
