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
    <div className="min-h-screen bg-[#080c14] text-slate-100 selection:bg-indigo-500 selection:text-white">
      <AdminNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Banner Welcome Admin */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-[11px] font-semibold text-indigo-300 mb-3">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Pusat Kendali Administrator TakumiSSW</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
              Dashboard Ringkasan LMS
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm">
              Pantau pendaftaran member, bank soal CBT, dan aktivitas belajar peserta Tokutei Ginou 2 Manufaktur.
            </p>
          </div>

          <button
            onClick={fetchDashboardStats}
            className="self-start sm:self-auto px-4 py-2 rounded-xl glass-card hover:bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700 transition-all flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4 text-indigo-400" />
            <span>Refresh Analytics</span>
          </button>
        </div>

        {/* Stats Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: Whitelist UserIDs */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-400">Total Whitelist UserID</span>
              <div className="text-2xl font-extrabold text-white mt-1">
                {stats?.totalWhitelistUsers || 150}
              </div>
              <span className="text-[10px] text-slate-500">Master Data Terdaftar</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <KeyRound className="w-6 h-6" />
            </div>
          </div>

          {/* Card 2: Registered Members */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-400">Member Aktif</span>
              <div className="text-2xl font-extrabold text-emerald-400 mt-1">
                {stats?.registeredMembers || 42}
              </div>
              <span className="text-[10px] text-slate-500">Sudah Buat Akun</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
          </div>

          {/* Card 3: CBT Questions */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-400">Bank Soal CBT</span>
              <div className="text-2xl font-extrabold text-cyan-400 mt-1">
                {stats?.totalQuestions || 65}
              </div>
              <span className="text-[10px] text-slate-500">Tersedia di DB</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
              <HelpCircle className="w-6 h-6" />
            </div>
          </div>

          {/* Card 4: Avg Pass Rate */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-slate-400">Rata-rata Kelulusan</span>
              <div className="text-2xl font-extrabold text-amber-400 mt-1">
                {stats?.avgPassRate || 78}%
              </div>
              <span className="text-[10px] text-slate-500">Passing Grade: 65%</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Quick Action Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/admin/master-users"
            className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-indigo-500/40 transition-all group block"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <KeyRound className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">Master Data Whitelist UserID</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Tambah, import batch CSV, dan kelola kode UserID yang diizinkan mendaftar.
            </p>
          </Link>

          <Link
            href="/admin/generator"
            className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-purple-500/40 transition-all group block"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Cpu className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">AI Question Generator</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Upload file modul mentah dan biarkan AI Gemini men-generate soal CBT otomatis.
            </p>
          </Link>

          <Link
            href="/admin/users"
            className="glass-panel p-6 rounded-2xl border border-slate-800 hover:border-emerald-500/40 transition-all group block"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
            </div>
            <h3 className="text-base font-bold text-white mb-1">User & Role Management</h3>
            <p className="text-slate-400 text-xs leading-relaxed">
              Lihat seluruh profil member terdaftar dan ubah hak akses (Member ↔ Admin).
            </p>
          </Link>
        </div>

        {/* Recent Attempts Table */}
        <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-indigo-400" />
            <span>Aktivitas Pengerjaan Ujian CBT Terakhir Peserta</span>
          </h3>

          <div className="overflow-x-auto border border-slate-800 rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/90 text-slate-400 text-[11px] uppercase tracking-wider border-b border-slate-800">
                  <th className="py-3 px-4">Peserta</th>
                  <th className="py-3 px-4">UserID</th>
                  <th className="py-3 px-4">Ujian CBT</th>
                  <th className="py-3 px-4">Nilai</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Waktu Selesai</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-xs">
                {stats?.recentAttempts?.map((att: any) => (
                  <tr key={att.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="py-3 px-4 font-semibold text-white">{att.userName}</td>
                    <td className="py-3 px-4 font-mono text-indigo-300">{att.userIdCode}</td>
                    <td className="py-3 px-4 text-slate-300">{att.examTitle}</td>
                    <td className="py-3 px-4 font-bold text-white">{att.score}%</td>
                    <td className="py-3 px-4">
                      {att.isPassed ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-semibold">
                          <CheckCircle2 className="w-3 h-3" /> LULUS
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-[10px] font-semibold">
                          <XCircle className="w-3 h-3" /> GAGAL
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right text-slate-400">{att.submittedAt}</td>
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
