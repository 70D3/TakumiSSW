'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ShieldCheck,
  User,
  Mail,
  Lock,
  KeyRound,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Loader2
} from 'lucide-react';
import ThemeToggle from '@/components/ui/ThemeToggle';

export default function RegisterPage() {
  const router = useRouter();
  const [userIdCode, setUserIdCode] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && document.cookie.includes('takumi_session=')) {
      const isAdmin = document.cookie.includes('takumi_session=admin');
      router.replace(isAdmin ? '/admin/dashboard' : '/dashboard');
    }
  }, [router]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!userIdCode || !fullName || !email || !password) {
      setErrorMsg('Semua kolom formulir wajib diisi.');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password minimal terdiri dari 6 karakter.');
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id_code: userIdCode,
          full_name: fullName,
          email,
          password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Gagal melakukan registrasi.');
      }

      setSuccessMsg(data.message || 'Registrasi berhasil! Mengalihkan ke halaman login...');
      
      // Redirect to login after 2 seconds
      setTimeout(() => {
        router.push('/login');
      }, 2000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Terjadi kesalahan sistem.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] flex items-center justify-center p-4 selection:bg-[#3673FC] selection:text-white transition-colors duration-250 relative">
      {/* Top Right Theme Toggle */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md">
        {/* Header Branding */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#3673FC] to-[#1F52F1] flex items-center justify-center font-bold text-white shadow-lg shadow-[#3673FC]/30">
              匠
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-[var(--text-header)]">
              Takumi<span className="text-[#3673FC]">SSW</span>
            </span>
          </Link>
          <h1 className="text-xl font-bold text-[var(--text-header)]">Registrasi Member Baru</h1>
          <p className="text-xs text-[var(--text-muted)] mt-1">
            Khusus Peserta Terdaftar Ujian Tokutei Ginou 2 Manufaktur
          </p>
        </div>

        {/* Info Card Whitelist */}
        <div className="glass-card p-3.5 rounded-xl border border-[#3673FC]/30 bg-[#3673FC]/10 mb-6 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#3673FC] shrink-0 mt-0.5" />
          <div className="text-xs text-[var(--text-desc)] leading-relaxed">
            <span className="font-semibold text-[var(--text-header)]">Registrasi Terproteksi:</span> Anda harus memiliki kode <code className="bg-[var(--bg-subcard)] border border-[var(--border-main)] px-1 py-0.5 rounded text-[#3673FC] font-mono">UserID</code> unik dari Admin untuk mendaftar. (Contoh Demo: <code className="bg-[var(--bg-subcard)] border border-[var(--border-main)] px-1 py-0.5 rounded text-[var(--text-header)]">TG2-2026-001</code>)
          </div>
        </div>

        {/* Register Form Card */}
        <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-[var(--border-main)] shadow-2xl">
          {errorMsg && (
            <div className="mb-5 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {successMsg && (
            <div className="mb-5 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 text-xs flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{successMsg}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            {/* Input 1: UserID Code */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                UserID Unik (dari Admin) <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Contoh: TG2-2026-001"
                  value={userIdCode}
                  onChange={(e) => setUserIdCode(e.target.value)}
                  className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[var(--text-header)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#3673FC] focus:ring-1 focus:ring-[#3673FC] transition-all font-mono"
                />
              </div>
            </div>

            {/* Input 2: Nama Lengkap */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                Nama Lengkap Peserta <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Masukkan nama lengkap Anda"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl pl-10 pr-4 py-2.5 text-sm text-[var(--text-header)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#3673FC] focus:ring-1 focus:ring-[#3673FC] transition-all"
                />
              </div>
            </div>

            {/* Input 3: Email */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                Alamat Email <span className="text-rose-400">*</span>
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

            {/* Input 4: Password */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                Password Akun <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  placeholder="Minimal 6 karakter"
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
                  <span>Memverifikasi UserID...</span>
                </>
              ) : (
                <>
                  <span>Daftar Akun Member</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-6 pt-5 border-t border-[var(--border-main)] text-center text-xs text-[var(--text-muted)]">
            Sudah memiliki akun?{' '}
            <Link href="/login" className="text-[#3673FC] font-semibold hover:underline">
              Masuk di sini
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
