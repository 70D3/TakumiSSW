'use client';

import { use } from 'react';
import Link from 'next/link';
import {
  Trophy,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  RotateCcw,
  BookOpen,
  Award,
  BarChart3,
  HelpCircle
} from 'lucide-react';
import { INITIAL_CBT_EXAM, INITIAL_CBT_QUESTIONS } from '@/lib/data/cbt-data';
import FuriganaText from '@/components/ui/FuriganaText';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function CBTResultPage({
  params
}: {
  params: Promise<{ examId: string }>;
}) {
  const resolvedParams = use(params);

  // Mock Result Data for Display & Verification
  const score = 80;
  const isPassed = true;
  const categoryScores = {
    K3: 100,
    MACHINING: 100,
    WELDING: 0,
    DRAWING: 100
  };

  const userAnswers: Record<string, string> = {
    'q-1': 'A',
    'q-2': 'A',
    'q-3': 'B', // Incorrect answer demo
    'q-4': 'A',
    'q-5': 'A'
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      {/* Header Nav */}
      <header className="sticky top-0 z-40 bg-[var(--bg-main)] border-b border-[var(--border-main)] px-4 lg:px-8 py-3.5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/cbt"
              className="p-2 rounded-xl glass-card hover:bg-[var(--border-main)] text-[var(--text-muted)] hover:text-[var(--text-header)] transition-all border border-[var(--border-main)]"
              title="Kembali ke Daftar CBT"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-bold text-lg text-[var(--text-header)]">Hasil & Pembahasan Ujian CBT</h1>
              <p className="text-[11px] text-[var(--text-muted)]">{INITIAL_CBT_EXAM.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="text-xs text-[#3673FC] font-semibold hover:underline hidden sm:block"
            >
              Dashboard Member
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Score Banner Card */}
        <div
          className={`glass-panel p-8 rounded-3xl border text-center space-y-4 shadow-lg ${
            isPassed
              ? 'border-emerald-500/40 bg-[var(--bg-card)]'
              : 'border-rose-500/40 bg-[var(--bg-card)]'
          }`}
        >
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-2xl ${
              isPassed
                ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40'
                : 'bg-rose-500/20 text-rose-600 dark:text-rose-400 border border-rose-500/40'
            }`}
          >
            <Trophy className="w-10 h-10" />
          </div>

          <div>
            <span
              className={`inline-block text-xs font-extrabold px-3 py-1 rounded-md text-white shadow-sm mb-2 ${
                isPassed
                  ? 'bg-emerald-600'
                  : 'bg-rose-600'
              }`}
            >
              {isPassed ? 'LULUS (合格)' : 'BELUM LULUS'}
            </span>
            <div className="text-4xl sm:text-5xl font-extrabold text-[var(--text-header)]">
              Skor: <span className={isPassed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>{score}%</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] mt-1 font-medium">
              Passing Grade Ujian: {INITIAL_CBT_EXAM.pass_grade_percentage}%
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/cbt/cbt-tg2-01"
              className="px-5 py-2.5 rounded-xl bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-[var(--text-header)] font-bold text-xs border border-[var(--border-main)] transition-all flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              <span>Ulangi Ujian Ini</span>
            </Link>
            <Link
              href="/dashboard"
              className="px-5 py-2.5 rounded-xl btn-brand-primary text-xs font-bold transition-all shadow-md"
            >
              Kembali ke Dashboard
            </Link>
          </div>
        </div>

        {/* Category Performance Breakdown */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-main)] space-y-4 shadow-sm">
          <h3 className="text-base font-bold text-[var(--text-header)] flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#3673FC]" />
            <span>Analisis Performa Nilai Per Sub-Sektor</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {Object.entries(categoryScores).map(([cat, catScore]) => (
              <div key={cat} className="p-4 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-main)] space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[var(--text-header)]">{cat}</span>
                  <span className={catScore >= 65 ? 'text-emerald-600 dark:text-emerald-400 font-extrabold' : 'text-rose-600 dark:text-rose-400 font-extrabold'}>
                    {catScore}%
                  </span>
                </div>
                <div className="w-full bg-[var(--bg-main)] h-2 rounded-full overflow-hidden border border-[var(--border-main)]">
                  <div
                    className={`h-full ${catScore >= 65 ? 'bg-emerald-500' : 'bg-rose-500'}`}
                    style={{ width: `${catScore}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Question Explanations */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-[var(--text-header)] flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#3673FC]" />
            <span>Pembahasan Soal & Kunci Jawaban ({INITIAL_CBT_QUESTIONS.length} Soal)</span>
          </h3>

          {INITIAL_CBT_QUESTIONS.map((q, idx) => {
            const userChoice = userAnswers[q.id];
            const isCorrect = userChoice === q.correct_option_id;

            return (
              <div
                key={q.id}
                className={`glass-panel p-6 rounded-2xl border ${
                  isCorrect ? 'border-[var(--border-main)]' : 'border-rose-500/40 bg-rose-500/5'
                } space-y-4 shadow-sm`}
              >
                <div className="flex items-center justify-between border-b border-[var(--border-main)] pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-[var(--bg-subcard)] text-xs font-bold text-[var(--text-header)] border border-[var(--border-main)]">
                      Soal No. {idx + 1}
                    </span>
                    <span className="text-xs font-bold text-[var(--text-muted)]">[{q.module_category}]</span>
                  </div>

                  <div>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/30">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Benar (+20 Poin)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 dark:text-rose-300 px-2.5 py-0.5 rounded bg-rose-500/15 border border-rose-500/30">
                        <XCircle className="w-3.5 h-3.5" /> Salah
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-sm font-bold text-[var(--text-header)] leading-relaxed">
                  <FuriganaText text={q.question_text} />
                </div>

                {/* Options List with Answers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {q.options.map((opt) => {
                    const isKey = opt.id === q.correct_option_id;
                    const isUserChoice = userChoice === opt.id;

                    let cardStyle = 'bg-[var(--bg-subcard)] border-[var(--border-main)] text-[var(--text-desc)]';
                    let badgeStyle = 'text-[var(--text-muted)] font-bold';

                    if (isKey) {
                      cardStyle = 'bg-emerald-500/15 border-emerald-500/50 text-[var(--text-header)] font-bold';
                      badgeStyle = 'text-emerald-700 dark:text-emerald-400 font-extrabold';
                    } else if (isUserChoice && !isCorrect) {
                      cardStyle = 'bg-rose-500/15 border-rose-500/50 text-[var(--text-header)] font-bold';
                      badgeStyle = 'text-rose-700 dark:text-rose-400 font-extrabold';
                    }

                    return (
                      <div key={opt.id} className={`p-3 rounded-xl border flex items-center gap-2 ${cardStyle}`}>
                        <span className={badgeStyle}>{opt.id}.</span>
                        <span>
                          <FuriganaText text={opt.text} />
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Detailed Explanation */}
                <div className="p-4 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-main)] space-y-2">
                  <span className="text-xs font-extrabold text-[#3673FC] block">💡 Pembahasan Detail:</span>
                  <div className="text-xs text-[var(--text-desc)] leading-relaxed font-medium">
                    <FuriganaText text={q.explanation} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
