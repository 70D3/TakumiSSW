'use client';

import { useTheme } from '@/context/ThemeProvider';
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle({ className = '' }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      className={`inline-flex items-center p-1 rounded-xl border border-[var(--border-main)] bg-[var(--bg-subcard)] shadow-sm transition-all ${className}`}
      role="radiogroup"
      aria-label="Pilih Mode Tampilan"
    >
      {/* Light Mode Tab */}
      <button
        type="button"
        onClick={() => setTheme('light')}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
          theme === 'light'
            ? 'bg-white text-[#3673FC] shadow-sm ring-1 ring-black/5'
            : 'text-[var(--text-desc)] hover:text-[var(--text-header)]'
        }`}
        title="Aktifkan Light Mode"
        aria-checked={theme === 'light'}
        role="radio"
      >
        <Sun className={`w-3.5 h-3.5 ${theme === 'light' ? 'text-amber-500 fill-amber-400' : ''}`} />
        <span className="hidden xs:inline">Light</span>
      </button>

      {/* Dark Mode Tab */}
      <button
        type="button"
        onClick={() => setTheme('dark')}
        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
          theme === 'dark'
            ? 'bg-[#3673FC] text-white shadow-sm'
            : 'text-[var(--text-desc)] hover:text-[var(--text-header)]'
        }`}
        title="Aktifkan Dark Mode"
        aria-checked={theme === 'dark'}
        role="radio"
      >
        <Moon className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-amber-300 fill-amber-300' : ''}`} />
        <span className="hidden xs:inline">Dark</span>
      </button>
    </div>
  );
}
