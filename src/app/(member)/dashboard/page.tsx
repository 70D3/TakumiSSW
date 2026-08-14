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
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function MemberDashboardPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      {/* Header Member Nav */}
      <header className="sticky top-0 z-40 bg-[var(--bg-main)] border-b border-[var(--border-main)] px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#3673FC] to-[#1F52F1] flex items-center justify-center font-bold text-white shadow-md shadow-[#3673FC]/20 shrink-0">
              匠
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-extrabold text-lg text-[var(--text-header)] leading-tight">
                Takumi<span className="text-[#3673FC]">SSW</span>
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#3673FC]/15 text-[#5B98FF] border border-[#3673FC]/30 w-fit mt-0.5">
                Dashboard Member
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Streak Badge (Hidden on mobile) */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold">
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>5 Hari Streak</span>
            </div>

            <ThemeToggle />

            <button
              onClick={() => {
                document.cookie = 'takumi_session=; path=/; max-age=0';
                window.location.href = '/login';
              }}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text-header)] transition-colors cursor-pointer ml-1"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Welcome Banner */}
        <div className="relative glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-main)] overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#3673FC]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#3673FC]/15 border border-[#3673FC]/30 text-[11px] font-bold text-[#3673FC] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>UserID: TG2-2026-001</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-header)] mb-2">
              Selamat Belajar, <span className="text-[#3673FC]">Budi Santoso</span>! 👋
            </h1>
            <p className="text-[var(--text-desc)] text-sm leading-relaxed mb-6 font-medium">
              Target Ujian Tokutei Ginou 2 Manufaktur: <span className="font-bold text-[var(--text-header)]">15 November 2026</span> (Sisa <span className="text-amber-500 dark:text-amber-400 font-extrabold">96 Hari Lagi</span>).
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/modules"
                className="px-5 py-2.5 rounded-xl btn-brand-primary font-semibold text-xs transition-all flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>Lanjutkan Modul K3 & 5S</span>
              </Link>
              <Link
                href="/cbt"
                className="px-5 py-2.5 rounded-xl bg-[var(--bg-subcard)] text-[var(--text-header)] hover:bg-[var(--border-main)] font-semibold text-xs border border-[var(--border-main)] transition-all flex items-center gap-2"
              >
                <Timer className="w-4 h-4 text-amber-500 dark:text-amber-400" />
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
            className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group block shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#3673FC]/15 border border-[#3673FC]/30 text-[#3673FC] flex items-center justify-center group-hover:scale-110 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[#3673FC] group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-header)] mb-1">Modul Pembelajaran</h3>
            <p className="text-[var(--text-desc)] text-xs leading-relaxed mb-4">
              Materi K3, 5S, Permesinan, Pengelasan, dan Gambar Teknik Pabrik.
            </p>
            <div className="w-full bg-[var(--bg-subcard)] h-2 rounded-full overflow-hidden border border-[var(--border-main)]">
              <div className="bg-[#3673FC] h-full w-[45%]" />
            </div>
            <span className="text-[11px] font-bold text-[#3673FC] mt-2 inline-block">
              Progres: 45% Selesai
            </span>
          </Link>

          {/* Card 2: Flashcard SRS */}
          <Link
            href="/flashcards"
            className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group block shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-[#3673FC] flex items-center justify-center group-hover:scale-110 transition-transform">
                <Brain className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[#3673FC] group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-header)] mb-1">Flashcard SRS Kanji</h3>
            <p className="text-[var(--text-desc)] text-xs leading-relaxed mb-4">
              Hafalan kosakata & kanji teknis manufaktur berbasis Spaced Repetition.
            </p>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-[#3673FC]/15 text-[#3673FC] text-xs font-bold border border-[#3673FC]/30">
                12 Kartu Siap Review Hari Ini
              </span>
            </div>
          </Link>

          {/* Card 3: Ujian CBT */}
          <Link
            href="/cbt"
            className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-amber-500/60 transition-all group block shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-500 dark:text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Timer className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-header)] mb-1">Simulasi Ujian CBT</h3>
            <p className="text-[var(--text-desc)] text-xs leading-relaxed mb-4">
              Try out 60 menit dengan acak soal, timer real-time, dan pembahasan kanji.
            </p>
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              <span className="text-xs font-semibold text-[var(--text-desc)]">
                Skor Tertinggi: <span className="text-emerald-600 dark:text-emerald-400 font-bold">78/100 (LULUS)</span>
              </span>
            </div>
          </Link>
        </div>

        {/* Recent Activity / Progress Overview */}
        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-[var(--border-main)] shadow-sm">
          <h3 className="text-base font-bold text-[var(--text-header)] mb-4 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#3673FC]" />
            <span>Riwayat Ujian CBT Terakhir</span>
          </h3>

          <div className="space-y-3">
            <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-main)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-md bg-emerald-600 text-white shadow-sm inline-block">
                    LULUS (合格)
                  </span>
                  <span className="text-[11px] text-[var(--text-desc)] font-semibold">
                    Dikerjakan pada 10 Agustus 2026 • 42 Menit
                  </span>
                </div>
                <h4 className="text-sm sm:text-base font-bold text-[var(--text-header)] leading-snug">
                  Try Out #1 — Simulasi Lengkap SSW TG2 Manufaktur
                </h4>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 pt-3 sm:pt-0 border-t sm:border-t-0 border-[var(--border-main)]">
                <div className="text-left sm:text-right">
                  <div className="text-xl sm:text-lg font-extrabold text-emerald-700 dark:text-emerald-400 leading-tight">
                    78 / 100
                  </div>
                  <div className="text-[10px] text-[var(--text-desc)] font-bold">
                    K3: 90% | Permesinan: 70%
                  </div>
                </div>
                <Link
                  href="/cbt/1/result"
                  className="px-4 py-2.5 rounded-xl btn-brand-primary text-xs font-bold shadow-md transition-all whitespace-nowrap cursor-pointer shrink-0"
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
