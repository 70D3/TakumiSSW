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
    <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#090d16] border-b border-slate-800 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="p-2 rounded-xl glass-card hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-slate-800"
              title="Kembali ke Dashboard"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="font-bold text-lg text-white">Modul Pembelajaran SSW TG2</h1>
              <p className="text-[11px] text-slate-400">Materi Spesifik Sektor Manufaktur (製造業)</p>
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
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Banner Intro */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/40">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-cyan-500/10 border border-cyan-500/20 text-[11px] font-semibold text-cyan-300 mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Interaktif Kanji Tooltip Enabled</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
              Kuis & Modul Pembelajaran Teknis
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Setiap teks modul dilengkapi dengan <span className="text-cyan-400 font-semibold">Kanji Interaktif yang bisa diklik</span> untuk mendengarkan audio pelafalan Jepang dan menyimpan kosakata ke Flashcard SRS Anda.
            </p>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-cyan-600 text-white shadow-md shadow-cyan-500/20'
                  : 'glass-card text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800'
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
                className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-md bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                      {mod.level}
                    </span>
                    <span className="text-xs text-slate-500 font-mono">Modul 0{idx + 1}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-300 transition-colors">
                    {mod.title}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {mod.description}
                  </p>
                </div>

                <div>
                  {/* Progress Bar */}
                  <div className="mb-4">
                    <div className="flex justify-between text-[11px] text-slate-400 font-medium mb-1">
                      <span>Progress Belajar</span>
                      <span className="text-cyan-400 font-bold">40%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-cyan-500 h-full w-[40%]" />
                    </div>
                  </div>

                  <Link
                    href={`/modules/${mod.id}`}
                    className="w-full py-2.5 rounded-xl bg-slate-800 text-white font-bold text-xs border border-slate-700 transition-all flex items-center justify-center gap-2 group-hover:bg-cyan-600 group-hover:border-cyan-500"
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
