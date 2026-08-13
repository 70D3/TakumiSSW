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
      <div className="flex items-center justify-between text-xs text-slate-400 px-2">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-slate-200">
            Kartu {currentIndex + 1} dari {cards.length}
          </span>
          <span className="px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 font-bold">
            Box Level {currentCard.box_level}
          </span>
        </div>
        <span className="text-cyan-400 font-semibold">{currentCard.category}</span>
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
          <div className="absolute inset-0 backface-hidden glass-panel p-8 rounded-3xl border border-slate-800 flex flex-col items-center justify-between text-center bg-gradient-to-b from-slate-900 via-slate-900 to-cyan-950/20 shadow-2xl group-hover:border-cyan-500/40 transition-colors">
            <div className="w-full flex items-center justify-between text-xs text-slate-400">
              <span className="truncate max-w-[200px]">{currentCard.moduleTitle}</span>
              <button
                onClick={handleAudioPlay}
                className={`p-2.5 rounded-xl ${
                  isPlayingAudio
                    ? 'bg-cyan-500 text-white animate-pulse'
                    : 'bg-slate-800 hover:bg-slate-700 text-cyan-400'
                } border border-slate-700 transition-all`}
                title="Putar Suara Pelafalan"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            </div>

            <div className="my-auto py-6">
              <span className="text-sm font-bold text-cyan-400 block mb-1">
                {currentCard.furigana}
              </span>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-wider">
                {currentCard.kanji}
              </h2>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <RotateCw className="w-4 h-4 text-cyan-400 animate-spin-slow" />
              <span>Klik kartu untuk balik & lihat arti</span>
            </div>
          </div>

          {/* BACK SIDE */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 glass-panel p-8 rounded-3xl border border-cyan-500/40 flex flex-col items-center justify-between text-center bg-slate-900 shadow-2xl">
            <div className="w-full text-right text-xs text-slate-400">
              <span>Klik kartu untuk kembali</span>
            </div>

            <div className="my-auto py-4 space-y-4 w-full">
              <div>
                <span className="text-xs font-semibold text-slate-400 block mb-1">
                  Arti Bahasa Indonesia:
                </span>
                <h3 className="text-2xl font-extrabold text-emerald-300">
                  {currentCard.indonesian_meaning}
                </h3>
              </div>

              {currentCard.sample_sentence_jp && (
                <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800 text-left">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block mb-1">
                    Contoh Kalimat Pabrik:
                  </span>
                  <p className="text-xs text-white font-medium mb-1">
                    {currentCard.sample_sentence_jp}
                  </p>
                  <p className="text-[11px] text-slate-400 italic">
                    {currentCard.sample_sentence_id}
                  </p>
                </div>
              )}
            </div>

            <div className="text-[11px] text-indigo-300 font-semibold">
              Pilih tingkat pemahaman Anda di bawah 👇
            </div>
          </div>
        </div>
      </div>

      {/* Action Rating Buttons */}
      <div className="grid grid-cols-3 gap-3 pt-2">
        <button
          onClick={() => handleRating('forget')}
          className="py-3 px-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold transition-all flex flex-col items-center gap-1 group"
        >
          <XCircle className="w-5 h-5 text-rose-400 group-hover:scale-110 transition-transform" />
          <span>❌ Lupa (Box 1)</span>
        </button>

        <button
          onClick={() => handleRating('doubt')}
          className="py-3 px-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold transition-all flex flex-col items-center gap-1 group"
        >
          <HelpCircle className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
          <span>🤔 Ragu-Ragu</span>
        </button>

        <button
          onClick={() => handleRating('know')}
          className="py-3 px-2 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all flex flex-col items-center gap-1 group"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
          <span>✅ Hafal! (+1 Box)</span>
        </button>
      </div>
    </div>
  );
}
