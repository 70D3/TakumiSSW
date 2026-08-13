import { NextResponse } from 'next/server';
import { INITIAL_CBT_EXAM, INITIAL_CBT_QUESTIONS } from '@/lib/data/cbt-data';
import { shuffleArray, calculateCBTScore } from '@/lib/cbt';

// In-memory attempts store for local dev
const attemptsStore: Record<string, any> = {
  'attempt-demo-1': {
    id: 'attempt-demo-1',
    user_id: 'user-demo',
    cbt_exam_id: 'cbt-tg2-01',
    score: 80,
    is_passed: true,
    category_scores: { K3: 100, MACHINING: 100, WELDING: 0, DRAWING: 100 },
    user_answers: { 'q-1': 'A', 'q-2': 'A', 'q-3': 'B', 'q-4': 'A', 'q-5': 'A' },
    created_at: new Date().toISOString()
  }
};

export async function GET(
  request: Request,
  { params }: { params: Promise<{ examId: string }> }
) {
  const { examId } = await params;

  // Double shuffling: shuffle questions order + shuffle options (A, B, C, D)
  const randomizedQuestions = shuffleArray(INITIAL_CBT_QUESTIONS).map((q) => ({
    ...q,
    options: shuffleArray(q.options)
  }));

  return NextResponse.json({
    exam: INITIAL_CBT_EXAM,
    questions: randomizedQuestions
  });
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ examId: string }> }
) {
  try {
    const { examId } = await params;
    const body = await request.json();
    const { user_answers } = body;

    const result = calculateCBTScore(
      INITIAL_CBT_QUESTIONS,
      user_answers || {},
      INITIAL_CBT_EXAM.pass_grade_percentage
    );

    const attemptId = `attempt-${Date.now()}`;
    const attemptRecord = {
      id: attemptId,
      user_id: 'user-demo',
      cbt_exam_id: examId,
      score: result.score,
      is_passed: result.isPassed,
      category_scores: result.categoryScores,
      user_answers: user_answers || {},
      created_at: new Date().toISOString()
    };

    attemptsStore[attemptId] = attemptRecord;

    return NextResponse.json({
      success: true,
      attemptId,
      result: {
        ...result,
        questions: INITIAL_CBT_QUESTIONS
      }
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Gagal memproses hasil ujian.' },
      { status: 500 }
    );
  }
}
