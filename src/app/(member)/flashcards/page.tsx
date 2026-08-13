'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Brain,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Clock,
  Trophy,
  Loader2
} from 'lucide-react';
import FlashcardDeck, { FlashcardItem } from '@/components/flashcards/FlashcardDeck';
import { RatingChoice } from '@/lib/srs';

export default function FlashcardsPage() {
  const router = useRouter();

  const [cards, setCards] = useState<FlashcardItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [masteredCount, setMasteredCount] = useState(0);

  const fetchFlashcards = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/flashcards');
      const data = await res.json();
      setCards(data.cards || []);
      setMasteredCount(data.masteredCount || 0);
    } catch (err) {
      console.error('Failed to load flashcards:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFlashcards();
  }, []);

  const handleReviewCard = async (cardId: string, rating: RatingChoice) => {
    try {
      await fetch('/api/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ flashcard_id: cardId, rating })
      });
    } catch (err) {
      console.error('Failed to submit SRS rating:', err);
    }
  };

  const handleFinishAll = () => {
    router.push('/dashboard');
  };

  const filteredCards =
    activeCategory === 'ALL'
      ? cards
      : cards.filter((c) => c.category === activeCategory);

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Header Nav */}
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
              <h1 className="font-bold text-lg text-white flex items-center gap-2">
                <Brain className="w-5 h-5 text-indigo-400" />
                <span>Flashcard SRS Kanji Teknis</span>
              </h1>
              <p className="text-[11px] text-slate-400">
                Spaced Repetition System (Leitner 5-Box Algorithm)
              </p>
            </div>
          </div>

          <Link
            href="/dashboard"
            className="text-xs text-indigo-400 font-semibold hover:underline hidden sm:block"
          >
            Dashboard Member
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Banner Overview */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-[11px] font-semibold text-indigo-300 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sistem Hafalan Otomatis Berbasis Waktu</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-1">
              Latihan Hafalan Kanji Manufaktur
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm">
              Kartu yang Anda <span className="text-emerald-400 font-semibold">Hafal</span> akan dijadwalkan ulang di box level lebih tinggi.
            </p>
          </div>

          {/* Stats Widget */}
          <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-slate-800 sm:pl-6 pt-4 sm:pt-0 w-full sm:w-auto justify-around sm:justify-start">
            <div className="text-center">
              <div className="text-xl font-extrabold text-indigo-400">{cards.length}</div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Total Kosakata</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-extrabold text-emerald-400">{masteredCount}</div>
              <div className="text-[10px] text-slate-400 uppercase font-semibold">Telah Dikuasai</div>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {[
            { id: 'ALL', label: 'Semua Kategori' },
            { id: 'K3', label: 'K3 & 5S Pabrik' },
            { id: 'MACHINING', label: 'Permesinan' },
            { id: 'WELDING', label: 'Pengelasan' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'glass-card text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Card Deck View */}
        {isLoading ? (
          <div className="glass-panel p-12 rounded-3xl border border-slate-800 text-center">
            <Loader2 className="w-8 h-8 animate-spin text-indigo-400 mx-auto mb-3" />
            <p className="text-xs text-slate-400">Memuat kartu flashcard SRS...</p>
          </div>
        ) : (
          <FlashcardDeck
            cards={filteredCards}
            onReviewCard={handleReviewCard}
            onFinishAll={handleFinishAll}
          />
        )}
      </main>
    </div>
  );
}
