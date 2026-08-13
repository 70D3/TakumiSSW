/**
 * Leitner 5-Box Spaced Repetition System (SRS) Algorithm
 *
 * Box 1: Review today (+4 hours)
 * Box 2: Review in 1 day (+24 hours)
 * Box 3: Review in 3 days (+72 hours)
 * Box 4: Review in 7 days (+168 hours)
 * Box 5: Mastered! Review in 14 days (+336 hours)
 */

export type RatingChoice = 'forget' | 'doubt' | 'know';

export interface SRSResult {
  nextBox: number;
  nextReviewAt: Date;
}

export function calculateNextSRS(currentBox: number, rating: RatingChoice): SRSResult {
  const now = new Date();
  let nextBox = currentBox;

  if (rating === 'forget') {
    // Drop back to Box 1
    nextBox = 1;
  } else if (rating === 'doubt') {
    // Keep current box or stay at 1
    nextBox = Math.max(1, currentBox);
  } else if (rating === 'know') {
    // Move up one box level (max 5)
    nextBox = Math.min(5, currentBox + 1);
  }

  // Calculate review interval based on box level
  const intervalHoursMap: Record<number, number> = {
    1: 4,      // Box 1: 4 jam lagi
    2: 24,     // Box 2: 1 hari lagi
    3: 72,     // Box 3: 3 hari lagi
    4: 168,    // Box 4: 7 hari lagi
    5: 336     // Box 5: 14 hari lagi (Mastered)
  };

  const hoursToAdd = intervalHoursMap[nextBox] || 24;
  const nextReviewAt = new Date(now.getTime() + hoursToAdd * 60 * 60 * 1000);

  return {
    nextBox,
    nextReviewAt
  };
}
