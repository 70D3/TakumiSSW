'use client';

import { useState, useEffect } from 'react';
import AdminNav from '@/components/layout/AdminNav';
import {
  Users,
  Search,
  ShieldCheck,
  ShieldAlert,
  UserCheck,
  Flame,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw
} from 'lucide-react';

interface UserRecord {
  id: string;
  user_id_code: string;
  full_name: string;
  email: string;
  role: 'member' | 'admin';
  current_streak: number;
  created_at: string;
}

export default function AdminUserManagementPage() {
  const [users, setUsers] = useState<UserRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<UserRecord | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      setUsers(data.users || []);
    } catch (err) {
      setErrorMsg('Gagal memuat daftar pengguna.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleRole = async () => {
    if (!selectedUser) return;
    setIsUpdating(true);
    setErrorMsg(null);
    setSuccessMsg(null);

    const targetRole = selectedUser.role === 'admin' ? 'member' : 'admin';

    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id_code: selectedUser.user_id_code,
          new_role: targetRole
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSuccessMsg(data.message);
      setSelectedUser(null);
      fetchUsers();
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal mengubah role pengguna.');
    } finally {
      setIsUpdating(false);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.user_id_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.email && u.email.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-emerald-500 selection:text-white transition-colors duration-250">
      <AdminNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-bold text-emerald-600 dark:text-emerald-300 mb-2">
              <Users className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>User & Role Access Management</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-header)]">
              Kelola Pengguna Terdaftar
            </h1>
            <p className="text-[var(--text-desc)] text-xs sm:text-sm mt-1 font-medium">
              Lihat seluruh member terdaftar dan ubah hak akses (Role: Member ↔ Admin).
            </p>
          </div>

          <button
            onClick={fetchUsers}
            className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-[var(--text-header)] text-xs font-bold border border-[var(--border-main)] transition-all flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <RefreshCw className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Refresh User List</span>
          </button>
        </div>

        {/* Alerts */}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-300 text-xs flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Users Table Card */}
        <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-base font-bold text-[var(--text-header)] flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Daftar Akun Terdaftar ({filteredUsers.length})</span>
            </h3>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari Nama / Email / UserID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[var(--text-header)] placeholder-[var(--text-muted)] focus:outline-none focus:border-emerald-500 transition-all"
              />
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto border border-[var(--border-main)] rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--bg-subcard)] text-[var(--text-desc)] text-[11px] uppercase tracking-wider border-b border-[var(--border-main)] font-bold">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">Nama Lengkap</th>
                  <th className="py-3 px-4">UserID Code</th>
                  <th className="py-3 px-4">Email</th>
                  <th className="py-3 px-4">Streak Belajar</th>
                  <th className="py-3 px-4">Role Hak Akses</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-main)] text-xs font-medium">
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-[var(--text-muted)]">
                      <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2 text-emerald-600 dark:text-emerald-400" />
                      Memuat daftar pengguna...
                    </td>
                  </tr>
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-[var(--text-muted)]">
                      Tidak ada pengguna yang cocok dengan pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user, idx) => (
                    <tr key={user.id || idx} className="hover:bg-[var(--bg-subcard)] transition-colors">
                      <td className="py-3 px-4 text-[var(--text-muted)] font-mono">{idx + 1}</td>
                      <td className="py-3 px-4 font-bold text-[var(--text-header)]">{user.full_name}</td>
                      <td className="py-3 px-4 font-mono font-bold text-[#3673FC]">
                        {user.user_id_code}
                      </td>
                      <td className="py-3 px-4 text-[var(--text-desc)]">{user.email || 'budi@takumissw.id'}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center gap-1 text-amber-500 dark:text-amber-400 font-bold">
                          <Flame className="w-3.5 h-3.5 fill-amber-500 dark:fill-amber-400" /> {user.current_streak || 1} Hari
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {user.role === 'admin' ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-500/15 text-purple-700 dark:text-purple-300 border border-purple-500/30 text-[10px] font-bold">
                            <ShieldAlert className="w-3 h-3" /> ADMIN
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--bg-subcard)] text-[var(--text-desc)] border border-[var(--border-main)] text-[10px] font-semibold">
                            <UserCheck className="w-3 h-3" /> MEMBER
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="px-3 py-1 rounded-lg bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-xs font-bold text-[var(--text-desc)] hover:text-[var(--text-header)] border border-[var(--border-main)] transition-all cursor-pointer"
                        >
                          Ubah Role
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Role Toggle Confirmation Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 dark:bg-slate-950/80 backdrop-blur-md">
          <div className="bg-[var(--bg-card)] p-6 sm:p-8 rounded-3xl border border-indigo-500/40 shadow-2xl max-w-md w-full text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-[#3673FC] flex items-center justify-center mx-auto">
              <ShieldAlert className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-[var(--text-header)] mb-1">Ubah Hak Akses Role Pengguna</h3>
              <p className="text-xs text-[var(--text-desc)] leading-relaxed">
                Ubah role pengguna <strong className="text-[var(--text-header)]">{selectedUser.full_name}</strong> ({selectedUser.user_id_code}) dari{' '}
                <span className="text-[#3673FC] font-bold uppercase">{selectedUser.role}</span> menjadi{' '}
                <span className="text-amber-500 dark:text-amber-300 font-bold uppercase">
                  {selectedUser.role === 'admin' ? 'member' : 'admin'}
                </span>
                ?
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setSelectedUser(null)}
                className="w-1/2 py-2.5 rounded-xl bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-[var(--text-desc)] text-xs font-semibold border border-[var(--border-main)] cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleToggleRole}
                disabled={isUpdating}
                className="w-1/2 py-2.5 rounded-xl btn-brand-primary text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md disabled:opacity-50"
              >
                {isUpdating ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Konfirmasi Ubah Role'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
