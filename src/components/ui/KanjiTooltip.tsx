'use client';

import { useState } from 'react';
import { Volume2, Bookmark, Check, X } from 'lucide-react';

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
        className="cursor-pointer border-b-2 border-dashed border-cyan-400/80 bg-cyan-500/10 px-1 py-0.5 rounded text-cyan-200 hover:bg-cyan-500/20 hover:text-white transition-all font-semibold inline-flex items-center gap-0.5"
        title="Klik untuk lihat arti & pelafalan"
      >
        <ruby>
          {kanji}
          <rt className="text-cyan-400 text-[10px] font-bold">{furigana}</rt>
        </ruby>
      </span>

      {/* Interactive Tooltip Popover */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm sm:absolute sm:inset-auto sm:top-full sm:left-0 sm:mt-2 sm:w-80 sm:p-0">
          <div className="glass-panel p-5 rounded-2xl border border-cyan-500/40 shadow-2xl bg-slate-900/95 w-full text-slate-100 text-left relative animate-in fade-in zoom-in-95 duration-150">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Kanji Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-3">
              <div>
                <span className="text-xs font-semibold text-cyan-400 block">{furigana}</span>
                <span className="text-2xl font-extrabold text-white">{kanji}</span>
              </div>
              <button
                onClick={handlePlayAudio}
                className={`p-2.5 rounded-xl ${
                  isPlayingAudio
                    ? 'bg-cyan-500 text-white animate-pulse'
                    : 'bg-slate-800 hover:bg-slate-700 text-cyan-400'
                } border border-slate-700 transition-all`}
                title="Putar Suara Pelafalan Jepang"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            {/* Meaning */}
            <div className="mb-3">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block mb-0.5">
                Arti Bahasa Indonesia:
              </span>
              <p className="text-sm font-bold text-emerald-300">{meaning}</p>
            </div>

            {/* Sample Sentence */}
            {sampleJP && (
              <div className="mb-4 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800/80">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                  Contoh Kalimat Pabrik:
                </span>
                <p className="text-xs text-white font-medium mb-1">{sampleJP}</p>
                <p className="text-[11px] text-slate-400 italic">{sampleID}</p>
              </div>
            )}

            {/* Add to Flashcard Button */}
            <button
              onClick={handleSaveToFlashcard}
              className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                isSaved
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-600/20'
              }`}
            >
              {isSaved ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Tersimpan di Flashcard SRS!</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  <span>+ Simpan ke Flashcard Saya</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </span>
  );
}
