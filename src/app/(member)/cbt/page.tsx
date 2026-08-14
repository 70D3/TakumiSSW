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
import ThemeToggle from '@/components/ui/ThemeToggle';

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
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      {/* Top Header Nav */}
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
                <Timer className="w-5 h-5 text-[#3673FC]" />
                <span>Simulasi Ujian CBT Realistis</span>
              </h1>
              <p className="text-[11px] text-[var(--text-muted)]">
                Standar Ujian Resmi Prometric Tokutei Ginou 2 (特定技能2号)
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
        {/* Banner Guidance */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-main)] shadow-lg">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#3673FC]/15 border border-[#3673FC]/30 text-[11px] font-bold text-[#3673FC] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Format Computer Based Test (CBT) Prometric</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-header)] mb-2">
            Uji Kemampuan Anda Sebelum Ujian Asli
          </h2>
          <p className="text-[var(--text-desc)] text-xs sm:text-sm leading-relaxed mb-6 font-medium">
            Soal diacak secara otomatis per sesi. Dilengkapi timer 60 menit, penanda ragu-ragu, serta limit pemutaran audio choukai.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-main)] flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-[#3673FC] shrink-0" />
              <span className="text-[var(--text-desc)]">Durasi: <strong className="text-[var(--text-header)]">60 Menit</strong></span>
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-main)] flex items-center gap-2.5">
              <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="text-[var(--text-desc)]">Syarat Lulus: <strong className="text-[var(--text-header)]">65% Skor</strong></span>
            </div>
            <div className="p-3 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-main)] flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#3673FC] shrink-0" />
              <span className="text-[var(--text-desc)]">Acak Soal Per Sesi</span>
            </div>
          </div>
        </div>

        {/* Exams List */}
        <div className="space-y-4">
          <h3 className="text-base font-bold text-[var(--text-header)] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#3673FC]" />
            <span>Pilih Paket Simulasi Ujian</span>
          </h3>

          {isLoading ? (
            <div className="glass-panel p-12 rounded-2xl border border-[var(--border-main)] text-center">
              <Loader2 className="w-6 h-6 animate-spin text-[#3673FC] mx-auto mb-2" />
              <p className="text-xs text-[var(--text-muted)]">Memuat daftar simulasi ujian...</p>
            </div>
          ) : (
            exams.map((exam) => (
              <div
                key={exam.id}
                className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6 group shadow-sm hover:shadow-md"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#3673FC]/15 text-[#3673FC] border border-[#3673FC]/30 text-[10px] font-bold">
                      PROMETRIC CBT
                    </span>
                    <span className="text-xs text-[var(--text-muted)] font-medium">
                      {exam.duration_minutes} Menit • Passing Grade {exam.pass_grade_percentage}%
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-[var(--text-header)] group-hover:text-[#3673FC] transition-colors">
                    {exam.title}
                  </h4>

                  <p className="text-[var(--text-desc)] text-xs leading-relaxed max-w-xl">
                    {exam.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedExam(exam)}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl btn-brand-primary text-xs flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-md"
                >
                  <Play className="w-4 h-4 fill-white" />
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
          <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[#3673FC]/40 max-w-md w-full text-center space-y-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="w-16 h-16 rounded-full bg-[#3673FC]/20 border border-[#3673FC]/40 text-[#3673FC] flex items-center justify-center mx-auto shadow-xl shadow-[#3673FC]/20">
              <Timer className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-extrabold text-[var(--text-header)] mb-1">Konfirmasi Mulai CBT</h3>
              <p className="text-xs text-[var(--text-desc)] leading-relaxed">
                Anda akan memulai <strong className="text-[var(--text-header)]">{selectedExam.title}</strong>. Timer {selectedExam.duration_minutes} menit akan langsung berjalan setelah Anda menekan tombol di bawah.
              </p>
            </div>

            <div className="bg-[var(--bg-subcard)] p-3.5 rounded-xl border border-[var(--border-main)] text-left text-xs text-[var(--text-desc)] space-y-2">
              <div className="flex items-center gap-2 text-[var(--text-header)] font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Timer 60 Menit dengan Auto-Submit</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-header)] font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Navigasi Soal & Tombol Ragu-Ragu</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-header)] font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>Hasil & Pembahasan Lengkap setelah selesai</span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setSelectedExam(null)}
                className="w-1/2 py-3 rounded-xl bg-[var(--bg-subcard)] text-[var(--text-desc)] hover:text-[var(--text-header)] text-xs font-bold border border-[var(--border-main)] transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={() => handleStartExam(selectedExam.id)}
                className="w-1/2 py-3 rounded-xl btn-brand-primary text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Mulai Sekarang</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
