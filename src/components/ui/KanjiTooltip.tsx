'use client';

import { useState } from 'react';
import { Volume2, Bookmark, Check, X } from 'lucide-react';
import FuriganaText from './FuriganaText';

interface KanjiTooltipProps {
  kanji: string;
  furigana: string;
  meaning: string;
  sampleJP?: string;
  sampleID?: string;
}

export default function KanjiTooltip({
  kanji,
  furigana,
  meaning,
  sampleJP,
  sampleID
}: KanjiTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Native Speech Synthesis for Japanese Audio Pronunciation
  const handlePlayAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(kanji);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;

      setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSaveToFlashcard = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <span className="relative inline-block my-0.5 mx-0.5">
      {/* Clickable Kanji Ruby Text */}
      <span
        onClick={() => setIsOpen(!isOpen)}
        className="cursor-pointer border-b-2 border-dashed border-[#3673FC]/80 bg-[#3673FC]/15 px-1 py-0.5 rounded text-[#3673FC] hover:bg-[#3673FC]/25 transition-all font-bold inline-flex items-center gap-0.5"
        title="Klik untuk lihat arti & pelafalan"
      >
        <ruby>
          {kanji}
          <rt className="text-[#3673FC] text-[10px] font-bold">{furigana}</rt>
        </ruby>
      </span>

      {/* Interactive Tooltip Popover */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm sm:absolute sm:inset-auto sm:top-full sm:left-0 sm:mt-2 sm:w-80 sm:p-0">
          <div className="glass-panel p-5 rounded-2xl border border-[var(--border-main)] shadow-2xl bg-[var(--bg-card)] text-[var(--text-header)] text-left relative animate-in fade-in zoom-in-95 duration-150">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-[var(--text-muted)] hover:text-[var(--text-header)] p-1 rounded-lg hover:bg-[var(--bg-subcard)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Kanji Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-main)] pb-3 mb-3">
              <div>
                <span className="text-xs font-bold text-[#3673FC] block">{furigana}</span>
                <span className="text-2xl font-extrabold text-[var(--text-header)]">{kanji}</span>
              </div>
              <button
                onClick={handlePlayAudio}
                className={`p-2.5 rounded-xl ${
                  isPlayingAudio
                    ? 'bg-[#3673FC] text-white animate-pulse'
                    : 'bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-[#3673FC]'
                } border border-[var(--border-main)] transition-all cursor-pointer`}
                title="Putar Suara Pelafalan Jepang"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Meaning */}
            <div className="mb-3">
              <span className="text-[10px] uppercase font-bold text-[var(--text-desc)] tracking-wider block mb-0.5">
                Arti Bahasa Indonesia:
              </span>
              <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-300">{meaning}</p>
            </div>

            {/* Sample Sentence */}
            {sampleJP && (
              <div className="mb-4 bg-[var(--bg-subcard)] p-3 rounded-xl border border-[var(--border-main)] space-y-1">
                <span className="text-[10px] uppercase font-bold text-[var(--text-desc)] block">
                  Contoh Penggunaan:
                </span>
                <p className="text-xs font-bold text-[var(--text-header)] leading-relaxed">
                  <FuriganaText text={sampleJP} />
                </p>
                {sampleID && (
                  <p className="text-[11px] text-[var(--text-desc)] italic font-medium">
                    {sampleID}
                  </p>
                )}
              </div>
            )}

            {/* Save to Flashcard Button */}
            <button
              onClick={handleSaveToFlashcard}
              disabled={isSaved}
              className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                isSaved
                  ? 'bg-emerald-500 text-white'
                  : 'btn-brand-primary'
              }`}
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Tersimpan di Flashcard!</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  <span>Simpan ke Flashcard SRS</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </span>
  );
}
