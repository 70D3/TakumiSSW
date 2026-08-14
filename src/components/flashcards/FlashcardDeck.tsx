'use client';

import { useState } from 'react';
import {
  Volume2,
  RotateCw,
  XCircle,
  HelpCircle,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Trophy,
  Bookmark
} from 'lucide-react';
import { RatingChoice } from '@/lib/srs';
import FuriganaText from '@/components/ui/FuriganaText';

export interface FlashcardItem {
  id: string;
  kanji: string;
  furigana: string;
  indonesian_meaning: string;
  sample_sentence_jp?: string;
  sample_sentence_id?: string;
  category: string;
  moduleTitle: string;
  box_level: number;
}

interface FlashcardDeckProps {
  cards: FlashcardItem[];
  onReviewCard: (cardId: string, rating: RatingChoice) => void;
  onFinishAll: () => void;
}

export default function FlashcardDeck({
  cards,
  onReviewCard,
  onFinishAll
}: FlashcardDeckProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  if (!cards || cards.length === 0 || currentIndex >= cards.length) {
    return (
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-emerald-500/40 bg-gradient-to-b from-slate-900 via-slate-900 to-emerald-950/30 text-center max-w-lg mx-auto space-y-6">
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-xl shadow-emerald-500/20">
          <Trophy className="w-10 h-10 animate-bounce" />
        </div>

        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
            Selamat! Sesi Selesai 🎉
          </h2>
          <p className="text-slate-300 text-sm leading-relaxed">
            Anda telah meninjau seluruh kartu hafalan harian untuk hari ini. Algoritma Spaced Repetition (SRS) telah menata jadwal ulangan berikutnya!
          </p>
        </div>

        <button
          onClick={onFinishAll}
          className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-sm shadow-xl shadow-emerald-500/20 hover:opacity-95 transition-all"
        >
          Kembali ke Dashboard Member
        </button>
      </div>
    );
  }

  const currentCard = cards[currentIndex];

  const handleAudioPlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentCard.kanji);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;

      setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);

      window.speechSynthesis.speak(utterance);
    }
  };

  const handleRating = (rating: RatingChoice) => {
    onReviewCard(currentCard.id, rating);
    setIsFlipped(false);
    if (currentIndex + 1 >= cards.length) {
      onFinishAll();
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      {/* Top Deck Info */}
      <div className="flex items-center justify-between text-xs text-[var(--text-desc)] px-2 font-medium">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[var(--text-header)]">
            Kartu {currentIndex + 1} dari {cards.length}
          </span>
          <span className="px-2.5 py-0.5 rounded-md bg-[#3673FC]/15 text-[#3673FC] border border-[#3673FC]/30 font-bold">
            Box Level {currentCard.box_level}
          </span>
        </div>
        <span className="text-[#3673FC] font-bold">{currentCard.category}</span>
      </div>

      {/* 3D Flashcard */}
      <div
        onClick={() => setIsFlipped(!isFlipped)}
        className="cursor-pointer perspective-1000 group min-h-[320px]"
      >
        <div
          className={`relative w-full min-h-[320px] transition-transform duration-500 transform-style-3d ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT SIDE */}
          <div className="absolute inset-0 backface-hidden glass-panel p-8 rounded-3xl border border-[var(--border-main)] flex flex-col items-center justify-between text-center bg-[var(--bg-card)] shadow-xl group-hover:border-[#3673FC]/60 transition-colors">
            <div className="w-full flex items-center justify-between text-xs text-[var(--text-desc)]">
              <span className="truncate max-w-[200px] font-semibold">{currentCard.moduleTitle}</span>
              <button
                onClick={handleAudioPlay}
                className={`p-2.5 rounded-xl ${
                  isPlayingAudio
                    ? 'bg-[#3673FC] text-white animate-pulse'
                    : 'bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-[#3673FC]'
                } border border-[var(--border-main)] transition-all cursor-pointer`}
                title="Putar Suara Pelafalan"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <div className="my-auto py-6">
              <span className="text-base font-extrabold text-[#3673FC] block mb-2 tracking-wide">
                {currentCard.furigana}
              </span>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-[var(--text-header)] tracking-wider">
                {currentCard.kanji}
              </h2>
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-[var(--text-desc)]">
              <RotateCw className="w-4 h-4 text-[#3673FC] animate-spin-slow" />
              <span>Klik kartu untuk balik & lihat arti</span>
            </div>
          </div>

          {/* BACK SIDE */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 glass-panel p-8 rounded-3xl border border-[#3673FC]/40 flex flex-col items-center justify-between text-center bg-[var(--bg-card)] shadow-xl">
            <div className="w-full text-right text-xs text-[var(--text-desc)] font-medium">
              <span>Klik kartu untuk kembali</span>
            </div>

            <div className="my-auto py-4 space-y-4 w-full">
              <div>
                <span className="text-xs font-bold text-[var(--text-desc)] block mb-1">
                  Arti Bahasa Indonesia:
                </span>
                <h3 className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-300">
                  {currentCard.indonesian_meaning}
                </h3>
              </div>

              {currentCard.sample_sentence_jp && (
                <div className="bg-[var(--bg-subcard)] p-3.5 rounded-xl border border-[var(--border-main)] text-left">
                  <span className="text-[10px] uppercase font-bold text-[var(--text-desc)] block mb-1">
                    Contoh Kalimat Pabrik:
                  </span>
                  <p className="text-xs text-[var(--text-header)] font-medium mb-1 leading-relaxed">
                    <FuriganaText text={currentCard.sample_sentence_jp} />
                  </p>
                  <p className="text-[11px] text-[var(--text-desc)] italic">
                    {currentCard.sample_sentence_id}
                  </p>
                </div>
              )}
            </div>

            <div className="text-[11px] text-[#3673FC] font-bold">
              Pilih tingkat pemahaman Anda di bawah 👇
            </div>
          </div>
        </div>
      </div>

      {/* Action Rating Buttons */}
      <div className="grid grid-cols-3 gap-3 pt-2">
        <button
          onClick={() => handleRating('forget')}
          className="py-3 px-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 dark:text-rose-300 dark:border-rose-500/30 text-xs font-bold transition-all flex flex-col items-center gap-1 group cursor-pointer shadow-sm"
        >
          <XCircle className="w-5 h-5 text-rose-500 dark:text-rose-400 group-hover:scale-110 transition-transform" />
          <span>❌ Lupa (Box 1)</span>
        </button>

        <button
          onClick={() => handleRating('doubt')}
          className="py-3 px-2 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 hover:bg-amber-100 dark:bg-amber-500/10 dark:hover:bg-amber-500/20 dark:text-amber-300 dark:border-amber-500/30 text-xs font-bold transition-all flex flex-col items-center gap-1 group cursor-pointer shadow-sm"
        >
          <HelpCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
          <span>🤔 Ragu-Ragu</span>
        </button>

        <button
          onClick={() => handleRating('know')}
          className="py-3 px-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 dark:text-emerald-300 dark:border-emerald-500/30 text-xs font-bold transition-all flex flex-col items-center gap-1 group cursor-pointer shadow-sm"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform" />
          <span>✅ Hafal! (+1 Box)</span>
        </button>
      </div>
    </div>
  );
}
