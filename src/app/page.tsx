import Link from 'next/link';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  Cpu,
  Flame,
  ShieldCheck,
  Sparkles,
  Timer,
  Wrench,
  ArrowRight,
  UserCheck
} from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 glass-panel border-b border-[var(--border-main)] bg-[var(--bg-main)]/90 backdrop-blur-md px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#3673FC] to-[#1F52F1] flex items-center justify-center font-bold text-white shadow-lg shadow-[#3673FC]/30">
              匠
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-[var(--text-header)]">
                Takumi<span className="text-[#3673FC]">SSW</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-bold px-2 py-0.5 rounded-full bg-[#3673FC]/15 text-[#3673FC] border border-[#3673FC]/30">
                特定技能2号 製造業
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-xs font-bold text-[var(--text-desc)] hover:text-[#3673FC] transition-colors"
            >
              Masuk
            </Link>
            <ThemeToggle />
            <Link
              href="/register"
              className="px-4 py-2 text-xs font-bold rounded-xl btn-brand-primary shadow-md transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <UserCheck className="w-4 h-4" />
              <span>Registrasi</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-16 pb-10 sm:pb-12 px-4 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#3673FC]/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-purple-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-subcard)] border border-[var(--border-main)] text-xs text-[#3673FC] font-bold mb-6 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#3673FC] animate-pulse" />
            <span>Platform Persiapan Ujian Tokutei Ginou Type 2 Manufaktur</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-[var(--text-header)] leading-tight mb-6">
            Kuasai Ujian <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-[#3673FC] via-indigo-500 to-purple-600 bg-clip-text text-transparent">
              Tokutei Ginou 2 Manufaktur
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[var(--text-desc)] max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed font-medium">
            Platform LMS interaktif khusus pekerja Indonesia di Jepang. Belajar materi K3, permesinan, pengelasan, hafalan Kanji SRS, dan latihan CBT realistis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Link
              href="/register"
              className="w-full sm:w-36 h-12 rounded-xl btn-brand-primary text-base font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Daftar</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-36 h-12 rounded-xl bg-[var(--bg-subcard)] text-[var(--text-header)] hover:bg-[var(--border-main)] font-bold text-base transition-all border border-[var(--border-main)] flex items-center justify-center cursor-pointer shadow-sm"
            >
              Masuk
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="pt-8 sm:pt-12 pb-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-header)] mb-3">
            Fitur Utama LMS TakumiSSW
          </h2>
          <p className="text-[var(--text-muted)] text-sm sm:text-base max-w-xl mx-auto font-medium">
            Dirancang khusus menyesuaikan kebutuhan pekerja shift di pabrik Jepang dengan waktu belajar yang fleksibel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group shadow-sm hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-[#3673FC]/15 border border-[#3673FC]/30 text-[#3673FC] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-header)] mb-2">
              Whitelist Registrasi Master Data
            </h3>
            <p className="text-[var(--text-desc)] text-sm leading-relaxed font-medium">
              Registrasi terproteksi hanya untuk peserta yang memiliki <code className="text-[#3673FC] font-mono bg-[var(--bg-subcard)] px-1 py-0.5 rounded border border-[var(--border-main)]">UserID</code> unik terdaftar di Master Data Admin.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group shadow-sm hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/15 border border-indigo-500/30 text-[#3673FC] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-header)] mb-2">
              Modul K3 & Sub-Sektor Manufaktur
            </h3>
            <p className="text-[var(--text-desc)] text-sm leading-relaxed font-medium">
              Modul K3/Anzen Eisei, 5S, Permesinan (*Machining*), dan Pengelasan (*Welding*) lengkap dengan bacaan gambar teknik.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group shadow-sm hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-600 dark:text-teal-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-[var(--text-header)] mb-2">
              Flashcard SRS & Audio Kanji
            </h3>
            <p className="text-[var(--text-desc)] text-sm leading-relaxed font-medium">
              Sistem hafalan Spaced Repetition (Leitner System) untuk kanji teknis dilengkapi audio pelafalan Jepang native.
            </p>
          </div>

          {/* Card 4 */}
          <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group shadow-sm hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-500 dark:text-amber-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Timer className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-header)] mb-2">
              Simulasi Ujian CBT Realistis
            </h3>
            <p className="text-[var(--text-desc)] text-sm leading-relaxed font-medium">
              Timer hitung mundur Prometric, acak soal & acak opsi jawaban, penanda ragu-ragu, serta limit pemutaran audio choukai.
            </p>
          </div>

          {/* Card 5 */}
          <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group shadow-sm hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-header)] mb-2">
              AI Question Generator (Admin)
            </h3>
            <p className="text-[var(--text-desc)] text-sm leading-relaxed font-medium">
              Panel Admin cerdas untuk men-generate soal teks, audio choukai, dan gambar otomatis dari dokumen modul mentah.
            </p>
          </div>

          {/* Card 6 */}
          <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group shadow-sm hover:shadow-md">
            <div className="w-12 h-12 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-600 dark:text-rose-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[var(--text-header)] mb-2">
              Daily Streak & Analytics Nilai
            </h3>
            <p className="text-[var(--text-desc)] text-sm leading-relaxed font-medium">
              Hitung mundur tanggal ujian, pelacak motivasi harian, dan grafik persentase nilai kelulusan per kategori bab.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-main)] py-8 px-4 text-center text-xs text-[var(--text-muted)] bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[var(--text-header)]">TakumiSSW</span>
            <span>— LMS Tokutei Ginou Type 2 Manufaktur</span>
          </div>
          <div>
            &copy; 2026 TakumiSSW. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
