'use client';

import Link from 'next/link';
import {
  BookOpen,
  Brain,
  Flame,
  Timer,
  Trophy,
  UserCheck,
  Wrench,
  ArrowRight,
  Sparkles,
  BarChart3,
  Calendar
} from 'lucide-react';

export default function MemberDashboardPage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Header Member Nav */}
      <header className="sticky top-0 z-40 bg-[#090d16] border-b border-slate-800/80 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-md shadow-cyan-500/20 shrink-0">
              匠
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-extrabold text-lg text-white leading-tight">
                Takumi<span className="text-cyan-400">SSW</span>
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 w-fit mt-0.5">
                Dashboard Member
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Streak Badge (Hidden on mobile) */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>5 Hari Streak</span>
            </div>

            <button
              onClick={() => {
                document.cookie = 'takumi_session=; path=/; max-age=0';
                window.location.href = '/login';
              }}
              className="text-xs text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Welcome Banner */}
        <div className="relative glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/30 overflow-hidden bg-gradient-to-r from-slate-900 via-slate-900/90 to-cyan-950/40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-[11px] font-semibold text-cyan-300 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>UserID: TG2-2026-001</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              Selamat Belajar, <span className="text-cyan-400">Budi Santoso</span>! 👋
            </h1>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Target Ujian Tokutei Ginou 2 Manufaktur: <span className="font-semibold text-white">15 November 2026</span> (Sisa <span className="text-amber-400 font-bold">96 Hari Lagi</span>).
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/modules"
                className="px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Lanjutkan Modul K3 & 5S</span>
              </Link>
              <Link
                href="/cbt"
                className="px-5 py-2.5 rounded-xl glass-card text-slate-200 hover:text-white font-semibold text-xs border border-slate-700 hover:bg-slate-800 transition-all flex items-center gap-2"
              >
                <Timer className="w-4 h-4 text-amber-400" />
                <span>Simulasi CBT (Try Out)</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Modul Pembelajaran */}
          <Link
            href="/modules"
            className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group block"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Modul Pembelajaran</h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-4">
              Materi K3, 5S, Permesinan, Pengelasan, dan Gambar Teknik Pabrik.
            </p>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div className="bg-cyan-500 h-full w-[45%]" />
            </div>
            <span className="text-[11px] font-semibold text-cyan-400 mt-2 inline-block">
              Progres: 45% Selesai
            </span>
          </Link>

          {/* Card 2: Flashcard SRS */}
          <Link
            href="/flashcards"
            className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/40 transition-all group block"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Brain className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Flashcard SRS Kanji</h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-4">
              Hafalan kosakata & kanji teknis manufaktur berbasis Spaced Repetition.
            </p>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 text-xs font-semibold border border-indigo-500/20">
                12 Kartu Siap Review Hari Ini
              </span>
            </div>
          </Link>

          {/* Card 3: Ujian CBT */}
          <Link
            href="/cbt"
            className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all group block"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Timer className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-amber-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Simulasi Ujian CBT</h3>
            <p className="text-slate-400 text-xs leading-relaxed mb-4">
              Try out 60 menit dengan acak soal, timer real-time, dan pembahasan kanji.
            </p>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span className="text-xs font-semibold text-slate-300">
                Skor Tertinggi: <span className="text-emerald-400 font-bold">78/100 (LULUS)</span>
              </span>
            </div>
          </Link>
        </div>

        {/* Recent Activity / Progress Overview */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800">
          <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <span>Riwayat Ujian CBT Terakhir</span>
          </h3>

          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  LULUS (合格)
                </span>
                <h4 className="text-sm font-semibold text-white mt-1">
                  Try Out #1 — Simulasi Lengkap SSW TG2 Manufaktur
                </h4>
                <p className="text-xs text-slate-400">
                  Dikerjakan pada 10 Agustus 2026 • Durasi: 42 Menit
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <div className="text-lg font-bold text-emerald-400">78 / 100</div>
                  <div className="text-[10px] text-slate-400">K3: 90% | Permesinan: 70%</div>
                </div>
                <Link
                  href="/cbt/1/result"
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-cyan-300 border border-slate-700 transition-all"
                >
                  Lihat Pembahasan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
