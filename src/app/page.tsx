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

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20">
              匠
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
                Takumi<span className="text-cyan-400">SSW</span>
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-semibold px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                特定技能2号 製造業
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-colors"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-sm font-semibold rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-500/20 transition-all flex items-center gap-1.5"
            >
              <UserCheck className="w-4 h-4" />
              <span>Registrasi Member</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-12 pb-20 px-4 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[400px] h-[300px] bg-indigo-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-cyan-300 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
            <span>Platform Persiapan Ujian Tokutei Ginou Type 2 Manufaktur</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight mb-6">
            Kuasai Ujian <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
              Tokutei Ginou 2 Manufaktur
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Platform LMS interaktif khusus pekerja Indonesia di Jepang. Belajar materi K3, permesinan, pengelasan, hafalan Kanji SRS, dan latihan CBT realistis.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <Link
              href="/register"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-base shadow-xl shadow-cyan-500/25 hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <span>Mulai Belajar Sekarang</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl glass-card text-slate-200 hover:text-white hover:bg-slate-800/80 font-semibold text-base transition-all border border-slate-700 flex items-center justify-center"
            >
              Masuk Akun Member
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Fitur Utama LMS TakumiSSW
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Dirancang khusus menyesuaikan kebutuhan pekerja shift di pabrik Jepang dengan waktu belajar yang fleksibel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Whitelist Registrasi Master Data
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Registrasi terproteksi hanya untuk peserta yang memiliki <code className="text-cyan-300 font-mono">UserID</code> unik terdaftar di Master Data Admin.
            </p>
          </div>

          {/* Card 2 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Modul K3 & Sub-Sektor Manufaktur
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Modul K3/Anzen Eisei, 5S, Permesinan (*Machining*), dan Pengelasan (*Welding*) lengkap dengan bacaan gambar teknik.
            </p>
          </div>

          {/* Card 3 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Flashcard SRS & Audio Kanji
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Sistem hafalan Spaced Repetition (Leitner System) untuk kanji teknis dilengkapi audio pelafalan Jepang native.
            </p>
          </div>

          {/* Card 4 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Timer className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Simulasi Ujian CBT Realistis
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Timer hitung mundur Prometric, acak soal & acak opsi jawaban, penanda ragu-ragu, serta limit pemutaran audio choukai.
            </p>
          </div>

          {/* Card 5 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              AI Question Generator (Admin)
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Panel Admin cerdas untuk men-generate soal teks, audio choukai, dan gambar otomatis dari dokumen modul mentah.
            </p>
          </div>

          {/* Card 6 */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/40 transition-all group">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              Daily Streak & Analytics Nilai
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Hitung mundur tanggal ujian, pelacak motivasi harian, dan grafik persentase nilai kelulusan per kategori bab.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 py-8 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-300">TakumiSSW</span>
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
