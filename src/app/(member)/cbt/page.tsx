'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Timer,
  ArrowLeft,
  ShieldCheck,
  Award,
  Sparkles,
  Play,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Loader2,
  FileText,
  Clock
} from 'lucide-react';
import { CBTExam } from '@/lib/types';

export default function CBTExamsListPage() {
  const router = useRouter();

  const [exams, setExams] = useState<CBTExam[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedExam, setSelectedExam] = useState<CBTExam | null>(null);

  useEffect(() => {
    async function fetchExams() {
      try {
        const res = await fetch('/api/cbt');
        const data = await res.json();
        setExams(data.exams || []);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchExams();
  }, []);

  const handleStartExam = (examId: string) => {
    router.push(`/cbt/${examId}`);
  };

  return (
    <div className="min-h-screen bg-[#080c14] text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      {/* Top Header Nav */}
      <header className="sticky top-0 z-40 bg-[#080c14] border-b border-slate-800 px-4 lg:px-8 py-3.5">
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
                <Timer className="w-5 h-5 text-amber-400" />
                <span>Simulasi Ujian CBT Realistis</span>
              </h1>
              <p className="text-[11px] text-slate-400">
                Standar Ujian Resmi Prometric Tokutei Ginou 2 (特定技能2号)
              </p>
            </div>
          </div>

          <Link
            href="/dashboard"
            className="text-xs text-amber-400 font-semibold hover:underline hidden sm:block"
          >
            Dashboard Member
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Banner Guidance */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-amber-950/30">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-[11px] font-semibold text-amber-300 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Format Computer Based Test (CBT) Prometric</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-2">
            Uji Kemampuan Anda Sebelum Ujian Asli
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
            Soal dan opsi jawaban diacak secara otomatis (*double shuffling*). Dilengkapi timer 60 menit, penanda ragu-ragu, serta limit pemutaran audio choukai.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Durasi: <strong>60 Menit</strong></span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2.5">
              <Award className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Syarat Lulus: <strong>65% Skor</strong></span>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Acak Soal & Jawaban</span>
            </div>
          </div>
        </div>

        {/* Exams List */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>Pilih Paket Simulasi Ujian</span>
          </h3>

          {isLoading ? (
            <div className="glass-panel p-12 rounded-2xl border border-slate-800 text-center">
              <Loader2 className="w-6 h-6 animate-spin text-amber-400 mx-auto mb-2" />
              <p className="text-xs text-slate-400">Memuat daftar simulasi ujian...</p>
            </div>
          ) : (
            exams.map((exam) => (
              <div
                key={exam.id}
                className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold">
                      PROMETRIC CBT
                    </span>
                    <span className="text-xs text-slate-400">
                      {exam.duration_minutes} Menit • Passing Grade {exam.pass_grade_percentage}%
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                    {exam.title}
                  </h4>

                  <p className="text-slate-400 text-xs leading-relaxed max-w-xl">
                    {exam.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedExam(exam)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 hover:scale-105 transition-all flex items-center justify-center gap-2 shrink-0"
                >
                  <Play className="w-4 h-4 fill-slate-950" />
                  <span>Mulai Ujian CBT</span>
                </button>
              </div>
            ))
          )}
        </div>
      </main>

      {/* Start Confirmation Modal */}
      {selectedExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/40 max-w-md w-full text-center space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mx-auto shadow-xl shadow-amber-500/20">
              <Timer className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-white mb-1">Konfirmasi Mulai CBT</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Anda akan memulai <strong className="text-white">{selectedExam.title}</strong>. Timer {selectedExam.duration_minutes} menit akan langsung berjalan setelah Anda menekan tombol di bawah.
              </p>
            </div>

            <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-left text-xs text-slate-400 space-y-1.5">
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Timer 60 Menit dengan Auto-Submit</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Navigasi Soal & Tombol Ragu-Ragu</span>
              </div>
              <div className="flex items-center gap-2 text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Hasil & Pembahasan Lengkap setelah selesai</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setSelectedExam(null)}
                className="w-1/2 py-3 rounded-xl glass-card text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 transition-all"
              >
                Batal
              </button>
              <button
                onClick={() => handleStartExam(selectedExam.id)}
                className="w-1/2 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-1.5"
              >
                <span>Mulai Sekarang</span>
                <Play className="w-3.5 h-3.5 fill-slate-950" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
