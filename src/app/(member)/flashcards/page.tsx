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
import ThemeToggle from '@/components/ui/ThemeToggle';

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
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      {/* Header Nav */}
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
              <h1 className="font-bold text-lg text-[var(--text-header)] flex items-center gap-2">
                <Brain className="w-5 h-5 text-[#5B98FF]" />
                <span>Flashcard SRS Kanji Teknis</span>
              </h1>
              <p className="text-[11px] text-[var(--text-muted)]">
                Spaced Repetition System (Leitner 5-Box Algorithm)
              </p>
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
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Banner Overview */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-main)] shadow-lg flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#3673FC]/15 border border-[#3673FC]/30 text-[11px] font-bold text-[#3673FC] mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sistem Hafalan Otomatis Berbasis Waktu</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--text-header)] mb-1">
              Latihan Hafalan Kanji Manufaktur
            </h2>
            <p className="text-[var(--text-desc)] text-xs sm:text-sm font-medium">
              Kartu yang Anda <span className="text-emerald-600 dark:text-emerald-400 font-bold">Hafal</span> akan dijadwalkan ulang di box level lebih tinggi.
            </p>
          </div>

          {/* Stats Widget */}
          <div className="flex items-center gap-4 border-t sm:border-t-0 sm:border-l border-[var(--border-main)] sm:pl-6 pt-4 sm:pt-0 w-full sm:w-auto justify-around sm:justify-start">
            <div className="text-center">
              <div className="text-xl font-extrabold text-[#3673FC]">{cards.length}</div>
              <div className="text-[10px] text-[var(--text-desc)] uppercase font-bold">Total Kosakata</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">{masteredCount}</div>
              <div className="text-[10px] text-[var(--text-desc)] uppercase font-bold">Telah Dikuasai</div>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: 'ALL', label: 'Semua Kategori' },
            { id: 'K3', label: 'K3 & 5S Pabrik' },
            { id: 'MACHINING', label: 'Permesinan' },
            { id: 'WELDING', label: 'Pengelasan' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'btn-brand-primary'
                  : 'bg-[var(--bg-subcard)] text-[var(--text-desc)] hover:bg-[var(--border-main)] border border-[var(--border-main)]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Card Deck View */}
        {isLoading ? (
          <div className="glass-panel p-12 rounded-3xl border border-[var(--border-main)] text-center">
            <Loader2 className="w-8 h-8 animate-spin text-[#3673FC] mx-auto mb-3" />
            <p className="text-xs text-[var(--text-muted)]">Memuat kartu flashcard SRS...</p>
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
