import { NextResponse } from 'next/server';
import { INITIAL_MODULES } from '@/lib/data/modules-data';
import { calculateNextSRS, RatingChoice } from '@/lib/srs';

// Aggregate default flashcards from modules
const ALL_FLASHCARDS = INITIAL_MODULES.flatMap((m) =>
  m.keyVocabularies.map((v) => ({
    ...v,
    category: m.category,
    moduleTitle: m.title
  }))
);

// In-memory user SRS progress store for local dev
const userProgressStore: Record<
  string,
  { box_level: number; next_review_at: string; last_reviewed_at: string }
> = {
  'fc-1': {
    box_level: 2,
    next_review_at: new Date().toISOString(),
    last_reviewed_at: new Date().toISOString()
  },
  'fc-2': {
    box_level: 1,
    next_review_at: new Date().toISOString(),
    last_reviewed_at: new Date().toISOString()
  }
};

export async function GET() {
  const cardsWithProgress = ALL_FLASHCARDS.map((card) => {
    const progress = userProgressStore[card.id] || {
      box_level: 1,
      next_review_at: new Date().toISOString(),
      last_reviewed_at: null
    };

    return {
      ...card,
      box_level: progress.box_level,
      next_review_at: progress.next_review_at
    };
  });

  return NextResponse.json({
    cards: cardsWithProgress,
    totalCount: cardsWithProgress.length,
    dueTodayCount: cardsWithProgress.length,
    masteredCount: cardsWithProgress.filter((c) => c.box_level === 5).length
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { flashcard_id, rating } = body as {
      flashcard_id: string;
      rating: RatingChoice;
    };

    if (!flashcard_id || !rating) {
      return NextResponse.json(
        { error: 'flashcard_id dan rating (forget|doubt|know) wajib diisi.' },
        { status: 400 }
      );
    }

    const currentProgress = userProgressStore[flashcard_id] || { box_level: 1 };
    const { nextBox, nextReviewAt } = calculateNextSRS(currentProgress.box_level, rating);

    userProgressStore[flashcard_id] = {
      box_level: nextBox,
      next_review_at: nextReviewAt.toISOString(),
      last_reviewed_at: new Date().toISOString()
    };

    return NextResponse.json({
      success: true,
      flashcard_id,
      new_box_level: nextBox,
      next_review_at: nextReviewAt.toISOString(),
      message: `Progress kartu diperbarui ke Box Level ${nextBox}`
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Gagal memperbarui progress SRS.' },
      { status: 500 }
    );
  }
}
