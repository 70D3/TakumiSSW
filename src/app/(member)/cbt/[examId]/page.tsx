'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import {
  Timer,
  Flag,
  ChevronLeft,
  ChevronRight,
  Send,
  Volume2,
  Maximize2,
  Loader2,
  CheckCircle2,
  X,
  MoreHorizontal
} from 'lucide-react';
import { Question, CBTExam } from '@/lib/types';
import { formatTimerSeconds } from '@/lib/cbt';

export default function CBTExamSessionPage({
  params
}: {
  params: Promise<{ examId: string }>;
}) {
  const router = useRouter();
  const resolvedParams = use(params);
  const examId = resolvedParams.examId;

  const [exam, setExam] = useState<CBTExam | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // State User Answers & Flags
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Record<string, boolean>>({});

  // Timer State (60 Minutes = 3600 seconds)
  const [timeLeft, setTimeLeft] = useState<number>(3600);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Modals
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);

  // Audio Play Limit counter (max 2 times per question)
  const [audioPlayCount, setAudioPlayCount] = useState<Record<string, number>>({});

  // Fetch Exam & Questions
  useEffect(() => {
    async function loadExam() {
      try {
        const res = await fetch(`/api/cbt/${examId}`);
        const data = await res.json();
        setExam(data.exam);
        setQuestions(data.questions || []);
        if (data.exam?.duration_minutes) {
          setTimeLeft(data.exam.duration_minutes * 60);
        }
      } catch (err) {
        console.error('Failed to load CBT questions:', err);
      }
    }
    loadExam();
  }, [examId]);

  // Real-time Countdown Timer
  useEffect(() => {
    if (timeLeft <= 0) {
      handleSubmitExam();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (optionId: string) => {
    if (!currentQuestion) return;
    setUserAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId
    }));
  };

  const handleToggleFlag = () => {
    if (!currentQuestion) return;
    setFlaggedQuestions((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id]
    }));
  };

  const handlePlayAudio = () => {
    if (!currentQuestion) return;
    const qId = currentQuestion.id;
    const currentPlays = audioPlayCount[qId] || 0;

    if (currentPlays >= 2) {
      alert('Batas pemutaran audio (2x) telah tercapai untuk soal ini.');
      return;
    }

    setAudioPlayCount((prev) => ({ ...prev, [qId]: currentPlays + 1 }));

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentQuestion.question_text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.85;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSubmitExam = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/cbt/${examId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_answers: userAnswers
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      // Redirect to Result Page
      router.push(`/cbt/${examId}/result?attemptId=${data.attemptId}`);
    } catch (err: any) {
      alert(err.message || 'Gagal mengirimkan ujian.');
      setIsSubmitting(false);
    }
  };

  if (!questions || questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#111322] flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-400 mx-auto" />
          <p className="text-xs text-slate-400">Memuat antarmuka CBT Prometric...</p>
        </div>
      </div>
    );
  }

  const answeredCount = Object.keys(userAnswers).length;
  const unansweredCount = questions.length - answeredCount;
  const flaggedCount = Object.values(flaggedQuestions).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-[#111325] text-slate-100 p-4 sm:p-6 lg:p-8 flex justify-center font-sans selection:bg-indigo-500 selection:text-white">
      {/* 2-Column Responsive Container matching Gambar 2 */}
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* PANEL KIRI (SIDEBAR): SISA WAKTU, NAVIGASI SOAL, & SELESAI */}
        <div className="lg:col-span-4 xl:col-span-3 space-y-4">
          
          {/* Box 1: Sisa Waktu */}
          <div className="bg-[#181a30] rounded-xl border border-slate-800/90 overflow-hidden shadow-xl">
            <div className="bg-[#1c1f38] px-4 py-2.5 border-b border-slate-800 font-bold text-xs tracking-wider text-slate-300 uppercase flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Timer className="w-4 h-4 text-amber-400" />
                <span>Sisa Waktu</span>
              </div>
            </div>
            <div className="p-4 bg-[#111325]/40 flex items-center justify-center">
              <div className="bg-[#090a14] text-amber-400 font-mono text-3xl sm:text-4xl font-black py-3 px-4 rounded-xl border border-amber-500/30 tracking-widest shadow-inner w-full text-center">
                {formatTimerSeconds(timeLeft)}
              </div>
            </div>
          </div>

          {/* Box 2: Navigasi Soal */}
          <div className="bg-[#181a30] rounded-xl border border-slate-800/90 overflow-hidden shadow-xl">
            <div className="bg-[#1c1f38] px-4 py-2.5 border-b border-slate-800 font-bold text-xs tracking-wider text-slate-300 uppercase flex items-center justify-between">
              <span>Navigasi Soal</span>
              <span className="text-[11px] text-slate-400 font-normal">
                {answeredCount}/{questions.length}
              </span>
            </div>
            
            <div className="p-4 space-y-4">
              {/* Grid 5 Kolom seperti Gambar 2 */}
              <div className="grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const isAnswered = !!userAnswers[q.id];
                  const isFlagged = !!flaggedQuestions[q.id];
                  const isCurrent = currentIndex === idx;

                  let tileStyle = 'bg-[#1f223d] text-slate-300 border-slate-700/80 hover:bg-[#25294a]';

                  if (isFlagged) {
                    tileStyle = 'bg-amber-500/30 text-amber-300 border-amber-400/90 font-bold';
                  } else if (isAnswered) {
                    tileStyle = 'bg-emerald-600/30 text-emerald-300 border-emerald-500/80 font-bold';
                  }

                  if (isCurrent) {
                    tileStyle += ' ring-2 ring-amber-400 ring-offset-2 ring-offset-[#181a30] font-black text-white scale-105 z-10';
                  }

                  return (
                    <button
                      key={q.id}
                      onClick={() => setCurrentIndex(idx)}
                      className={`h-10 rounded-lg text-xs border transition-all flex items-center justify-center cursor-pointer ${tileStyle}`}
                      title={`Soal No. ${idx + 1}`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              {/* Status Legend Box */}
              <div className="pt-3 border-t border-slate-800/80 space-y-2 text-xs text-slate-300">
                <div className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 rounded bg-emerald-600/40 border border-emerald-400 inline-block shrink-0"></span>
                  <span>Dijawab ({answeredCount})</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 rounded bg-[#1f223d] border border-slate-700 inline-block shrink-0"></span>
                  <span>Belum ({unansweredCount})</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 rounded bg-amber-500/40 border border-amber-400 inline-block shrink-0"></span>
                  <span>Ragu-ragu ({flaggedCount})</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <span className="w-3.5 h-3.5 rounded bg-[#181a30] border-2 border-amber-400 inline-block shrink-0"></span>
                  <span>Sedang Dibuka (No. {currentIndex + 1})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Box 3: Selesai & Kirim */}
          <div className="bg-[#181a30] rounded-xl border border-slate-800/90 p-4 space-y-3 shadow-xl">
            <p className="text-xs text-slate-400 leading-relaxed">
              Pastikan semua soal sudah dijawab sebelum mengirim.
            </p>
            <button
              onClick={() => setShowSubmitModal(true)}
              className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer tracking-wider uppercase"
            >
              <Send className="w-4 h-4" />
              <span>Selesai & Kirim</span>
            </button>
          </div>

        </div>

        {/* PANEL KANAN (MAIN CONTENT): HEADER SOAL, CARD SOAL, DOKUMEN & OPSI, TOMBOL NAVIGASI */}
        <div className="lg:col-span-8 xl:col-span-9">
          <div className="bg-[#181a30] p-5 sm:p-8 rounded-2xl border border-slate-800/90 shadow-2xl space-y-6 min-h-[580px] flex flex-col justify-between">
            
            {/* Top Bar inside Right Panel */}
            <div className="space-y-4 pb-4 border-b border-slate-800/80">
              <div className="flex items-center justify-between flex-wrap gap-3">
                {/* Question Counter + Audio Button */}
                <div className="flex items-center gap-3">
                  <span className="text-base sm:text-lg font-extrabold text-slate-100 tracking-wide uppercase">
                    Pertanyaan {currentIndex + 1} Dari {questions.length}
                  </span>
                  <button
                    onClick={handlePlayAudio}
                    className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-semibold"
                    title="Putar Audio Soal"
                  >
                    <Volume2 className="w-4 h-4 text-indigo-300" />
                    <span className="hidden sm:inline">Audio</span>
                  </button>
                </div>

                {/* Badges + Tandai Ragu Button */}
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 rounded bg-indigo-950/80 text-indigo-300 border border-indigo-800/80 text-xs font-bold">
                    学科
                  </span>
                  <span className="px-2.5 py-1 rounded bg-slate-800/80 text-slate-300 border border-slate-700 text-xs font-bold">
                    {currentQuestion.module_category}
                  </span>
                  <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold">
                    3点
                  </span>

                  <button
                    onClick={handleToggleFlag}
                    className={`px-3 py-1 rounded text-xs font-bold border transition-all flex items-center gap-1.5 cursor-pointer ${
                      flaggedQuestions[currentQuestion.id]
                        ? 'bg-amber-500/20 text-amber-300 border-amber-400'
                        : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-slate-200'
                    }`}
                  >
                    <Flag className={`w-3.5 h-3.5 ${flaggedQuestions[currentQuestion.id] ? 'fill-amber-400 text-amber-400' : ''}`} />
                    <span>{flaggedQuestions[currentQuestion.id] ? 'Ragu' : 'Tandai Ragu'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Question Text & Options Section */}
            <div className="space-y-6 flex-1">
              {/* Question Text */}
              <div className="text-base sm:text-lg font-semibold text-slate-100 leading-relaxed">
                {currentQuestion.question_text}
              </div>

              {/* Image Viewer Component if Visual Question */}
              {currentQuestion.image_url && (
                <div className="relative group rounded-xl overflow-hidden border border-slate-700 bg-slate-950 p-2 max-w-md mx-auto">
                  <img
                    src={currentQuestion.image_url}
                    alt="Gambar Teknik / Alat Ukur"
                    className="w-full h-auto object-contain rounded-lg"
                  />
                  <button
                    onClick={() => setZoomedImage(currentQuestion.image_url || null)}
                    className="absolute top-3 right-3 p-2 rounded-lg bg-slate-900/80 text-white hover:bg-indigo-500 transition-colors border border-slate-700 cursor-pointer"
                    title="Perbesar Gambar Teknik (Zoom In)"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Options A, B, C, D List */}
              <div className="space-y-3 pt-2">
                {currentQuestion.options.map((opt) => {
                  const isSelected = userAnswers[currentQuestion.id] === opt.id;

                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleSelectOption(opt.id)}
                      className={`w-full text-left p-4 rounded-xl border text-sm font-semibold transition-all flex items-start gap-4 cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600/30 border-indigo-400 text-white shadow-lg shadow-indigo-600/20 ring-1 ring-indigo-400'
                          : 'bg-[#1f223d] border-slate-800/80 text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                          isSelected
                            ? 'bg-indigo-500 text-white shadow-md'
                            : 'bg-slate-800/90 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {opt.id}
                      </div>
                      <span className="mt-0.5 leading-relaxed">{opt.text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Navigation Buttons (< Kembali | Lanjut >) inside Right Panel */}
            <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-4">
              <button
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
                className="py-3 px-6 rounded-xl bg-[#1c1f38] hover:bg-[#25294a] text-slate-300 font-bold text-xs sm:text-sm border border-slate-800/80 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Kembali</span>
              </button>

              {currentIndex === questions.length - 1 ? (
                <button
                  onClick={() => setShowSubmitModal(true)}
                  className="py-3 px-6 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-500/20 hover:opacity-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Selesai & Kirim</span>
                  <Send className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
                  className="py-3 px-6 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/30"
                >
                  <span>Lanjut</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Image Zoom Modal */}
      {zoomedImage && (
        <div
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md cursor-zoom-out"
        >
          <img
            src={zoomedImage}
            alt="Zoomed Teknik"
            className="max-w-full max-h-full object-contain rounded-xl shadow-2xl border border-slate-700"
          />
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="bg-[#181a30] p-6 sm:p-8 rounded-3xl border border-emerald-500/40 max-w-md w-full text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
              <Send className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-white mb-1">Akhiri Ujian CBT?</h3>
              <p className="text-xs text-slate-300">
                Anda telah menjawab <strong className="text-white">{answeredCount} dari {questions.length}</strong> soal.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="w-1/2 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 cursor-pointer"
              >
                Kembali Periksa
              </button>
              <button
                onClick={handleSubmitExam}
                disabled={isSubmitting}
                className="w-1/2 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Kirim Jawaban'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
