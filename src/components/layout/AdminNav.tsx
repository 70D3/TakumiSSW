'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ShieldAlert,
  LayoutDashboard,
  KeyRound,
  BookOpen,
  HelpCircle,
  Cpu,
  Users,
  LogOut
} from 'lucide-react';

import ThemeToggle from '@/components/ui/ThemeToggle';

export default function AdminNav() {
  const pathname = usePathname();

  const navItems = [
    { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/master-users', label: 'Master Data UserID', icon: KeyRound },
    { href: '/admin/modules', label: 'Kelola Modul', icon: BookOpen },
    { href: '/admin/questions', label: 'Bank Soal', icon: HelpCircle },
    { href: '/admin/generator', label: 'AI Question Generator', icon: Cpu },
    { href: '/admin/users', label: 'User Management', icon: Users },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-[var(--border-main)] bg-[var(--bg-main)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Branding */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#3673FC] to-[#1F52F1] flex items-center justify-center font-bold text-white shadow-lg shadow-[#3673FC]/30">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-[var(--text-header)]">
                Takumi<span className="text-[#3673FC]">SSW</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#3673FC]/15 text-[#3673FC] border border-[#3673FC]/30">
                PANEL ADMIN
              </span>
            </div>
          </div>
        </div>

        {/* User Action */}
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-xs text-[var(--text-desc)] hover:text-[#3673FC] font-semibold transition-colors flex items-center gap-1 hidden sm:flex"
          >
            <span>Layar Member</span>
          </Link>
          <ThemeToggle />
          <button
            onClick={() => {
              document.cookie = 'takumi_session=; path=/; max-age=0';
              window.location.href = '/login';
            }}
            className="px-3 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 dark:bg-rose-500/10 dark:border-rose-500/20 dark:text-rose-300 text-xs font-semibold hover:bg-rose-100 transition-all flex items-center gap-1.5 cursor-pointer ml-1"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </div>

      {/* Admin Subnav */}
      <div className="border-t border-[var(--border-main)] px-4 sm:px-6 bg-[var(--bg-subcard)] overflow-x-auto">
        <div className="max-w-7xl mx-auto flex items-center gap-1 py-1.5 min-w-max">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                  isActive
                    ? 'btn-brand-primary'
                    : 'text-[var(--text-desc)] hover:text-[var(--text-header)] hover:bg-[var(--border-main)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}
