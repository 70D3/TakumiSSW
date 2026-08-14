'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  ShieldCheck,
  Wrench,
  Flame,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Clock,
  ArrowLeft
} from 'lucide-react';
import { INITIAL_MODULES } from '@/lib/data/modules-data';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function ModulesPage() {
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const categories = [
    { id: 'ALL', label: 'Semua Modul' },
    { id: 'K3', label: 'K3 & 5S Pabrik' },
    { id: 'MACHINING', label: 'Permesinan (Machining)' },
    { id: 'WELDING', label: 'Pengelasan (Welding)' }
  ];

  const filteredModules =
    activeCategory === 'ALL'
      ? INITIAL_MODULES
      : INITIAL_MODULES.filter((m) => m.category === activeCategory);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[var(--bg-main)] border-b border-[var(--border-main)] px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="p-2 rounded-xl glass-card hover:bg-[var(--border-main)] text-[var(--text-muted)] hover:text-[var(--text-header)] transition-all border border-[var(--border-main)]"
              title="Kembali ke Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-bold text-lg text-[var(--text-header)]">Modul Pembelajaran SSW TG2</h1>
              <p className="text-[11px] text-[var(--text-muted)]">Materi Spesifik Sektor Manufaktur (製造業)</p>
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
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Banner Intro */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-main)] shadow-lg">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#3673FC]/15 border border-[#3673FC]/30 text-[11px] font-bold text-[#3673FC] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interaktif Kanji Tooltip Enabled</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-header)] mb-2">
              Kuis & Modul Pembelajaran Teknis
            </h2>
            <p className="text-[var(--text-desc)] text-xs sm:text-sm leading-relaxed font-medium">
              Setiap teks modul dilengkapi dengan <span className="text-[#3673FC] font-bold">Kanji Interaktif yang bisa diklik</span> untuk mendengarkan audio pelafalan Jepang dan menyimpan kosakata ke Flashcard SRS Anda.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'btn-brand-primary'
                  : 'bg-[var(--bg-subcard)] text-[var(--text-desc)] hover:bg-[var(--border-main)] border border-[var(--border-main)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Modules Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModules.map((mod, idx) => {
            return (
              <div
                key={mod.id}
                className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all flex flex-col justify-between group shadow-sm hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-[#3673FC]/15 text-[#3673FC] border border-[#3673FC]/30">
                      {mod.level}
                    </span>
                    <span className="text-xs text-[var(--text-muted)] font-mono">Modul 0{idx + 1}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[var(--text-header)] mb-2 group-hover:text-[#3673FC] transition-colors">
                    {mod.title}
                  </h3>

                  <p className="text-[var(--text-desc)] text-xs leading-relaxed mb-6">
                    {mod.description}
                  </p>
                </div>

                <div>
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-[11px] text-[var(--text-desc)] font-semibold mb-1">
                      <span>Progress Belajar</span>
                      <span className="text-[#3673FC] font-bold">40%</span>
                    </div>
                    <div className="w-full bg-[var(--bg-subcard)] h-2 rounded-full overflow-hidden border border-[var(--border-main)]">
                      <div className="bg-[#3673FC] h-full w-[40%]" />
                    </div>
                  </div>

                  <Link
                    href={`/modules/${mod.id}`}
                    className="w-full py-2.5 rounded-xl bg-[var(--bg-subcard)] text-[var(--text-header)] font-bold text-xs border border-[var(--border-main)] transition-all flex items-center justify-center gap-2 group-hover:btn-brand-primary"
                  >
                    <span>Mulai Belajar Modul</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
