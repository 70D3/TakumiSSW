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
    <div className="min-h-screen bg-[#080c14] text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Header Nav */}
      <header className="sticky top-0 z-40 bg-[#080c14] border-b border-slate-800 px-4 lg:px-8 py-3.5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/cbt"
              className="p-2 rounded-xl glass-card hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-slate-800"
              title="Kembali ke Daftar CBT"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-bold text-lg text-white">Hasil & Pembahasan Ujian CBT</h1>
              <p className="text-[11px] text-slate-400">{INITIAL_CBT_EXAM.title}</p>
            </div>
          </div>

          <Link
            href="/dashboard"
            className="text-xs text-cyan-400 font-semibold hover:underline hidden sm:block"
          >
            Dashboard Member
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Score Banner Card */}
        <div
          className={`glass-panel p-8 rounded-3xl border text-center space-y-4 ${
            isPassed
              ? 'border-emerald-500/40 bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950/20'
              : 'border-rose-500/40 bg-gradient-to-b from-slate-900 via-slate-900 to-rose-950/20'
          }`}
        >
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-2xl ${
              isPassed
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                : 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
            }`}
          >
            <Trophy className="w-10 h-10" />
          </div>

          <div>
            <span
              className={`inline-block text-xs font-bold px-3 py-1 rounded-full border mb-2 ${
                isPassed
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
              }`}
            >
              {isPassed ? 'LULUS (合格)' : 'BELUM LULUS'}
            </span>
            <div className="text-4xl sm:text-5xl font-extrabold text-white">
              Skor: <span className={isPassed ? 'text-emerald-400' : 'text-rose-400'}>{score}%</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Passing Grade Ujian: {INITIAL_CBT_EXAM.pass_grade_percentage}%
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/cbt/cbt-tg2-01"
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4 text-amber-400" />
              <span>Ulangi Ujian Ini</span>
            </Link>
            <Link
              href="/dashboard"
              className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all"
            >
              Kembali ke Dashboard
            </Link>
          </div>
        </div>

        {/* Category Performance Breakdown */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-cyan-400" />
            <span>Analisis Performa Nilai Per Sub-Sektor</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {Object.entries(categoryScores).map(([cat, catScore]) => (
              <div key={cat} className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-2">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-300">{cat}</span>
                  <span className={catScore >= 65 ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                    {catScore}%
                  </span>
                </div>
                <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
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
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-400" />
            <span>Pembahasan Soal & Kunci Jawaban ({INITIAL_CBT_QUESTIONS.length} Soal)</span>
          </h3>

          {INITIAL_CBT_QUESTIONS.map((q, idx) => {
            const userChoice = userAnswers[q.id];
            const isCorrect = userChoice === q.correct_option_id;

            return (
              <div
                key={q.id}
                className={`glass-panel p-6 rounded-2xl border ${
                  isCorrect ? 'border-slate-800' : 'border-rose-500/40 bg-rose-950/10'
                } space-y-4`}
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded bg-slate-800 text-xs font-bold text-slate-300 border border-slate-700">
                      Soal No. {idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">[{q.module_category}]</span>
                  </div>

                  <div>
                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400 px-2.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Benar (+20 Poin)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-400 px-2.5 py-0.5 rounded bg-rose-500/10 border border-rose-500/20">
                        <XCircle className="w-3.5 h-3.5" /> Salah
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-sm font-bold text-white leading-relaxed">
                  {q.question_text}
                </div>

                {/* Options List with Answers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {q.options.map((opt) => {
                    const isKey = opt.id === q.correct_option_id;
                    const isUserChoice = userChoice === opt.id;

                    let cardStyle = 'bg-slate-900 border-slate-800 text-slate-400';
                    if (isKey) {
                      cardStyle = 'bg-emerald-500/15 border-emerald-500/40 text-emerald-200 font-bold';
                    } else if (isUserChoice && !isCorrect) {
                      cardStyle = 'bg-rose-500/15 border-rose-500/40 text-rose-200 font-bold';
                    }

                    return (
                      <div key={opt.id} className={`p-3 rounded-xl border flex items-center gap-2 ${cardStyle}`}>
                        <span className="font-bold">{opt.id}.</span>
                        <span>{opt.text}</span>
                      </div>
                    );
                  })}
                </div>

                {/* Detailed Explanation */}
                <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <span className="text-xs font-bold text-cyan-400 block">💡 Pembahasan Detail:</span>
                  <p className="text-xs text-slate-300 leading-relaxed">{q.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
