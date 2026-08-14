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
import ThemeToggle from '@/components/ui/ThemeToggle';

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
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      {/* Top Header Nav */}
      <header className="sticky top-0 z-40 bg-[var(--bg-main)] border-b border-[var(--border-main)] px-4 lg:px-8 py-3.5">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/modules"
              className="p-2 rounded-xl glass-card hover:bg-[var(--border-main)] text-[var(--text-muted)] hover:text-[var(--text-header)] transition-all border border-[var(--border-main)]"
              title="Kembali ke Daftar Modul"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#3673FC]/15 text-[#5B98FF] border border-[#3673FC]/30">
                {currentModule.category}
              </span>
              <h1 className="font-bold text-base sm:text-lg text-[var(--text-header)] mt-0.5">
                {currentModule.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/flashcards"
              className="px-3.5 py-1.5 rounded-xl bg-[#3673FC]/20 text-[#BDD6FF] text-xs font-semibold border border-[#3673FC]/30 hover:bg-[#3673FC]/30 transition-all flex items-center gap-1.5"
            >
              <Bookmark className="w-4 h-4 text-[#5B98FF]" />
              <span className="hidden sm:inline">Latihan Flashcards</span>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Module Header Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-main)] shadow-lg">
          <div className="flex items-center gap-2 text-[#3673FC] text-xs font-bold mb-2">
            <Sparkles className="w-4 h-4" />
            <span>Petunjuk: Klik pada teks kanji yang digarisbawahi untuk melihat arti & audio!</span>
          </div>
          <p className="text-[var(--text-desc)] text-sm leading-relaxed mb-4 font-medium">
            {currentModule.description}
          </p>

          <div className="flex items-center gap-4 text-xs text-[var(--text-desc)] pt-3 border-t border-[var(--border-main)] font-semibold">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Status: Sedang Dipelajari</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-500 dark:text-amber-400" />
              <span>Level: {currentModule.level}</span>
            </div>
          </div>
        </div>

        {/* Lesson Sections */}
        <div className="space-y-8">
          {currentModule.contentSections.map((section, sIdx) => (
            <div
              key={sIdx}
              className="glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-main)] space-y-4 shadow-sm"
            >
              <h2 className="text-lg font-bold text-[var(--text-header)] border-b border-[var(--border-main)] pb-3 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#3673FC]" />
                <span>{section.sectionTitle}</span>
              </h2>

              <div className="space-y-4 text-[var(--text-desc)] text-sm leading-relaxed">
                {section.paragraphs.map((p, pIdx) => (
                  <div key={pIdx} className="p-4 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-main)]">
                    <p className="mb-3 text-[var(--text-header)] font-medium leading-relaxed">
                      {p.text}
                    </p>

                    {/* Interactive Kanji Cards list if available */}
                    {p.interactiveKanji && p.interactiveKanji.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-[var(--border-main)] flex flex-wrap gap-2">
                        <span className="text-[11px] font-bold text-[var(--text-desc)] w-full mb-1">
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
        <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] bg-[var(--bg-card)] shadow-md flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#3673FC]/15 border border-[#3673FC]/30 text-[#3673FC] flex items-center justify-center shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[var(--text-header)]">Uji Pemahaman Bab Ini</h3>
              <p className="text-xs text-[var(--text-desc)] mt-0.5 font-medium">
                Kerjakan 5 kuis singkat untuk mengevaluasi pemahaman modul {currentModule.title}.
              </p>
            </div>
          </div>

          <Link
            href="/cbt"
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl btn-brand-primary text-xs font-bold shadow-md transition-all text-center whitespace-nowrap cursor-pointer"
          >
            Mulai Kuis Bab Ini
          </Link>
        </div>
      </main>
    </div>
  );
}
