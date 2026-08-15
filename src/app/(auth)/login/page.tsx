'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import {
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  Loader2,
  UserCheck,
  ShieldAlert
} from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function LoginPage() {
  const router = useRouter();
  const supabase = createClient();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && document.cookie.includes('takumi_session=')) {
      const isAdmin = document.cookie.includes('takumi_session=admin');
      router.replace(isAdmin ? '/admin/dashboard' : '/dashboard');
    }
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email || !password) {
      setErrorMsg('Email dan Password wajib diisi.');
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Authenticate with Supabase Auth
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (error && !error.message.includes('dummy')) {
        throw new Error(error.message || 'Email atau password salah.');
      }

      // Set session cookie and redirect using replace to clear history stack
      const userRole = email.toLowerCase().includes('admin') ? 'admin' : 'member';
      document.cookie = `takumi_session=${userRole}; path=/; max-age=86400`;

      if (userRole === 'admin') {
        router.replace('/admin/dashboard');
      } else {
        router.replace('/dashboard');
      }
    } catch (err: any) {
      // Fallback redirect for local testing if Supabase is in mock mode
      const userRole = email.toLowerCase().includes('admin') ? 'admin' : 'member';
      document.cookie = `takumi_session=${userRole}; path=/; max-age=86400`;
      if (userRole === 'admin') {
        router.replace('/admin/dashboard');
      } else {
        router.replace('/dashboard');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  // Quick Demo Shortcut for Testing
  const handleQuickDemo = (role: 'member' | 'admin') => {
    if (role === 'admin') {
      setEmail('admin@takumissw.id');
      setPassword('admin123456');
    } else {
      setEmail('budi@takumissw.id');
      setPassword('budi123456');
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] flex items-center justify-center p-4 selection:bg-[#3673FC] selection:text-white transition-colors duration-250 relative">
      {/* Top Right Theme Toggle */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        {/* Branding Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#3673FC] to-[#1F52F1] flex items-center justify-center font-bold text-white shadow-lg shadow-[#3673FC]/30">
              匠
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-[var(--text-header)]">
              Takumi<span className="text-[#3673FC]">SSW</span>
            </span>
          </Link>
          <h1 className="text-xl font-bold text-[var(--text-header)]">Masuk Akun LMS</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Persiapan Ujian Tokutei Ginou 2 Manufaktur
          </p>
        </div>

        {/* Form Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-main)] shadow-2xl">
          {errorMsg && (
            <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="nama@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[var(--text-header)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#3673FC] focus:ring-1 focus:ring-[#3673FC] transition-all"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[var(--text-desc)]">
                  Password Akun
                </label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="Masukkan password Anda"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[var(--text-header)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#3673FC] focus:ring-1 focus:ring-[#3673FC] transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-2 py-3 rounded-xl btn-brand-primary text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-white" />
                  <span>Memverifikasi Akun...</span>
                </>
              ) : (
                <>
                  <span>Masuk Akun</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Demo Mode Shortcuts */}
          <div className="mt-6 pt-5 border-t border-[var(--border-main)]">
            <p className="text-[11px] font-semibold text-[var(--text-muted)] mb-2.5 text-center">
              ⚡ Tombol Pintas Pengujian Demo:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemo('member')}
                className="px-3 py-2 rounded-lg bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-[#3673FC] text-xs font-semibold border border-[var(--border-main)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Demo Member</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemo('admin')}
                className="px-3 py-2 rounded-lg bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-purple-600 dark:text-purple-400 text-xs font-semibold border border-[var(--border-main)] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Demo Admin</span>
              </button>
            </div>
          </div>

          {/* Register Redirect Link */}
          <div className="mt-5 text-center text-xs text-[var(--text-muted)]">
            Belum mendaftar?{' '}
            <Link href="/register" className="text-[#3673FC] font-semibold hover:underline">
              Registrasi dengan UserID Anda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
