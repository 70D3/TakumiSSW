'use client';

import { use } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Volume2,
  Bookmark,
  Award,
  HelpCircle
} from 'lucide-react';
import { INITIAL_MODULES } from '@/lib/data/modules-data';
import KanjiTooltip from '@/components/ui/KanjiTooltip';

export default function ModuleDetailPage({
  params
}: {
  params: Promise<{ moduleId: string }>;
}) {
  const resolvedParams = use(params);
  const moduleId = resolvedParams.moduleId;

  const currentModule =
    INITIAL_MODULES.find((m) => m.id === moduleId) || INITIAL_MODULES[0];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Header Nav */}
      <header className="sticky top-0 z-40 bg-[#090d16] border-b border-slate-800 px-4 lg:px-8 py-3.5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/modules"
              className="p-2 rounded-xl glass-card hover:bg-slate-800 text-slate-400 hover:text-white transition-all border border-slate-800"
              title="Kembali ke Daftar Modul"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                {currentModule.category}
              </span>
              <h1 className="font-bold text-base sm:text-lg text-white mt-0.5">
                {currentModule.title}
              </h1>
            </div>
          </div>

          <Link
            href="/flashcards"
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30 hover:bg-indigo-600/30 transition-all flex items-center gap-1.5"
          >
            <Bookmark className="w-4 h-4 text-indigo-400" />
            <span className="hidden sm:inline">Latihan Flashcards</span>
          </Link>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Module Header Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/30">
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Petunjuk: Klik pada teks kanji yang digarisbawahi untuk melihat arti & audio!</span>
          </div>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            {currentModule.description}
          </p>

          <div className="flex items-center gap-4 text-xs text-slate-400 pt-3 border-t border-slate-800">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Status: Sedang Dipelajari</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-400" />
              <span>Level: {currentModule.level}</span>
            </div>
          </div>
        </div>

        {/* Lesson Sections */}
        <div className="space-y-8">
          {currentModule.contentSections.map((section, sIdx) => (
            <div
              key={sIdx}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-800 space-y-4"
            >
              <h2 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-cyan-400" />
                <span>{section.sectionTitle}</span>
              </h2>

              <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
                {section.paragraphs.map((p, pIdx) => (
                  <div key={pIdx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
                    <p className="mb-3">
                      {/* Interactive Kanji Tooltips rendered inside paragraph */}
                      {p.text}
                    </p>

                    {/* Interactive Kanji Cards list if available */}
                    {p.interactiveKanji && p.interactiveKanji.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-wrap gap-2">
                        <span className="text-[11px] font-bold text-slate-400 w-full mb-1">
                          📌 Kosakata Kanji Penting di Paragraf Ini:
                        </span>
                        {p.interactiveKanji.map((item, kIdx) => (
                          <KanjiTooltip
                            key={kIdx}
                            kanji={item.kanji}
                            furigana={item.furigana}
                            meaning={item.meaning}
                            sampleJP={item.sampleJP}
                            sampleID={item.sampleID}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Micro-Quiz Box */}
        <div className="glass-panel p-6 rounded-2xl border border-indigo-500/30 bg-indigo-500/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Uji Pemahaman Bab Ini</h3>
              <p className="text-xs text-slate-400">
                Kerjakan 5 kuis singkat untuk mengevaluasi pemahaman modul {currentModule.title}.
              </p>
            </div>
          </div>

          <Link
            href="/cbt"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-lg shadow-indigo-600/20 transition-all text-center whitespace-nowrap"
          >
            Mulai Kuis Bab Ini
          </Link>
        </div>
      </main>
    </div>
  );
}
