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
    <header className="sticky top-0 z-50 glass-panel border-b border-indigo-500/20 bg-slate-950/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Branding */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/30">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-white">
                Takumi<span className="text-indigo-400">SSW</span>
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                PANEL ADMIN
              </span>
            </div>
          </div>
        </div>

        {/* User Action */}
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="text-xs text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1"
          >
            <span>Layar Member</span>
          </Link>
          <button
            onClick={() => {
              document.cookie = 'takumi_session=; path=/; max-age=0';
              window.location.href = '/login';
            }}
            className="px-3 py-1.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold hover:bg-rose-500/20 transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>
      </div>

      {/* Admin Subnav */}
      <div className="border-t border-slate-800/80 px-4 sm:px-6 bg-slate-900/60 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex items-center gap-1 py-1.5 min-w-max">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-2 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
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
