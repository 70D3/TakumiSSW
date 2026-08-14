'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import AdminNav from '@/components/layout/AdminNav';
import {
  ShieldAlert,
  Users,
  KeyRound,
  HelpCircle,
  TrendingUp,
  Cpu,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Sparkles,
  BarChart3,
  RefreshCw
} from 'lucide-react';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDashboardStats = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/dashboard');
      const data = await res.json();
      setStats(data.stats);
    } catch (err) {
      console.error('Failed to load dashboard stats:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      <AdminNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Banner Welcome Admin */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[var(--border-main)] shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#3673FC]/15 border border-[#3673FC]/30 text-[11px] font-bold text-[#3673FC] mb-3">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Pusat Kendali Administrator TakumiSSW</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-header)] mb-1">
              Dashboard Ringkasan LMS
            </h1>
            <p className="text-[var(--text-desc)] text-xs sm:text-sm font-medium">
              Pantau pendaftaran member, bank soal CBT, dan aktivitas belajar peserta Tokutei Ginou 2 Manufaktur.
            </p>
          </div>

          <button
            onClick={fetchDashboardStats}
            className="self-start sm:self-auto px-4 py-2 rounded-xl bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-[var(--text-header)] text-xs font-bold border border-[var(--border-main)] transition-all flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <RefreshCw className="w-4 h-4 text-[#3673FC]" />
            <span>Refresh Analytics</span>
          </button>
        </div>

        {/* Stats Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Whitelist UserIDs */}
          <div className="glass-panel p-5 rounded-2xl border border-[var(--border-main)] flex items-center justify-between shadow-sm">
            <div>
              <span className="text-xs font-bold text-[var(--text-desc)]">Total Whitelist UserID</span>
              <div className="text-2xl font-extrabold text-[var(--text-header)] mt-1">
                {stats?.totalWhitelistUsers || 150}
              </div>
              <span className="text-[10px] text-[var(--text-muted)] font-medium">Master Data Terdaftar</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#3673FC]/15 border border-[#3673FC]/30 text-[#3673FC] flex items-center justify-center">
              <KeyRound className="w-6 h-6" />
            </div>
          </div>

          {/* Card 2: Registered Members */}
          <div className="glass-panel p-5 rounded-2xl border border-[var(--border-main)] flex items-center justify-between shadow-sm">
            <div>
              <span className="text-xs font-bold text-[var(--text-desc)]">Member Aktif</span>
              <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                {stats?.registeredMembers || 42}
              </div>
              <span className="text-[10px] text-[var(--text-muted)] font-medium">Sudah Buat Akun</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

          {/* Card 3: CBT Questions */}
          <div className="glass-panel p-5 rounded-2xl border border-[var(--border-main)] flex items-center justify-between shadow-sm">
            <div>
              <span className="text-xs font-bold text-[var(--text-desc)]">Bank Soal CBT</span>
              <div className="text-2xl font-extrabold text-[#3673FC] mt-1">
                {stats?.totalQuestions || 65}
              </div>
              <span className="text-[10px] text-[var(--text-muted)] font-medium">Tersedia di DB</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#3673FC]/15 border border-[#3673FC]/30 text-[#3673FC] flex items-center justify-center">
              <HelpCircle className="w-6 h-6" />
            </div>
          </div>

          {/* Card 4: Avg Pass Rate */}
          <div className="glass-panel p-5 rounded-2xl border border-[var(--border-main)] flex items-center justify-between shadow-sm">
            <div>
              <span className="text-xs font-bold text-[var(--text-desc)]">Rata-rata Kelulusan</span>
              <div className="text-2xl font-extrabold text-amber-500 dark:text-amber-400 mt-1">
                {stats?.avgPassRate || 78}%
              </div>
              <span className="text-[10px] text-[var(--text-muted)] font-medium">Passing Grade: 65%</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-500 dark:text-amber-400 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Quick Action Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/admin/master-users"
            className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group block shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#3673FC]/15 border border-[#3673FC]/30 text-[#3673FC] flex items-center justify-center group-hover:scale-110 transition-transform">
                <KeyRound className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[#3673FC] group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-base font-bold text-[var(--text-header)] mb-1">Master Data Whitelist UserID</h3>
            <p className="text-[var(--text-desc)] text-xs leading-relaxed">
              Tambah, import batch CSV, dan kelola kode UserID yang diizinkan mendaftar.
            </p>
          </Link>

          <Link
            href="/admin/generator"
            className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-[#3673FC]/60 transition-all group block shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/15 border border-purple-500/30 text-purple-600 dark:text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-purple-600 dark:group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-base font-bold text-[var(--text-header)] mb-1">AI Question Generator</h3>
            <p className="text-[var(--text-desc)] text-xs leading-relaxed">
              Upload file modul mentah dan biarkan AI Gemini men-generate soal CBT otomatis.
            </p>
          </Link>

          <Link
            href="/admin/users"
            className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] hover:border-emerald-500/60 transition-all group block shadow-sm hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--text-muted)] group-hover:text-emerald-600 dark:group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-base font-bold text-[var(--text-header)] mb-1">User & Role Management</h3>
            <p className="text-[var(--text-desc)] text-xs leading-relaxed">
              Lihat seluruh profil member terdaftar dan ubah hak akses (Member ↔ Admin).
            </p>
          </Link>
        </div>

        {/* Recent Attempts Table */}
        <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] space-y-4 shadow-sm">
          <h3 className="text-base font-bold text-[var(--text-header)] flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#3673FC]" />
            <span>Aktivitas Pengerjaan Ujian CBT Terakhir Peserta</span>
          </h3>

          <div className="overflow-x-auto border border-[var(--border-main)] rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--bg-subcard)] text-[var(--text-desc)] text-[11px] uppercase tracking-wider border-b border-[var(--border-main)] font-bold">
                  <th className="py-3 px-4">Peserta</th>
                  <th className="py-3 px-4">UserID</th>
                  <th className="py-3 px-4">Ujian CBT</th>
                  <th className="py-3 px-4">Nilai</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Waktu Selesai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-main)] text-xs font-medium">
                {stats?.recentAttempts?.map((att: any) => (
                  <tr key={att.id} className="hover:bg-[var(--bg-subcard)] transition-colors">
                    <td className="py-3 px-4 font-bold text-[var(--text-header)]">{att.userName}</td>
                    <td className="py-3 px-4 font-mono text-[#3673FC] font-bold">{att.userIdCode}</td>
                    <td className="py-3 px-4 text-[var(--text-desc)]">{att.examTitle}</td>
                    <td className="py-3 px-4 font-extrabold text-[var(--text-header)]">{att.score}%</td>
                    <td className="py-3 px-4">
                      {att.isPassed ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-extrabold shadow-sm">
                          <CheckCircle2 className="w-3 h-3 text-white" /> LULUS
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-rose-600 text-white text-[10px] font-extrabold shadow-sm">
                          <XCircle className="w-3 h-3 text-white" /> GAGAL
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right text-[var(--text-muted)]">{att.submittedAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
