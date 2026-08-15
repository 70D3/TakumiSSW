'use client';

import { useState, useEffect } from 'react';
import AdminNav from '@/components/layout/AdminNav';
import {
  KeyRound,
  UserPlus,
  FileSpreadsheet,
  Search,
  Filter,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  PlusCircle,
  UploadCloud,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';

interface MasterUser {
  id: string;
  user_id_code: string;
  full_name: string;
  note?: string;
  is_registered: boolean;
  created_at: string;
}

export default function AdminMasterUsersPage() {
  const [users, setUsers] = useState<MasterUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'registered' | 'pending'>('all');

  // Input Single state
  const [activeTab, setActiveTab] = useState<'single' | 'batch'>('single');
  const [singleCode, setSingleCode] = useState('');
  const [singleName, setSingleName] = useState('');
  const [singleNote, setSingleNote] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  // Input Batch state
  const [batchText, setBatchText] = useState('');
  const [isImporting, setIsImporting] = useState(false);

  // Fetch users on mount
  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/admin/master-users');
      const data = await res.json();
      setUsers(data.users || []);
    } catch (err: any) {
      setErrorMsg('Gagal memuat data Master Users.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Handle Single Add
  const handleSingleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!singleCode || !singleName) {
      setErrorMsg('Kode UserID dan Nama Lengkap wajib diisi.');
      return;
    }

    setIsAdding(true);

    try {
      const res = await fetch('/api/admin/master-users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'single',
          user_id_code: singleCode,
          full_name: singleName,
          note: singleNote
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSuccessMsg(data.message);
      setSingleCode('');
      setSingleName('');
      setSingleNote('');
      fetchUsers();
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal menambahkan UserID.');
    } finally {
      setIsAdding(false);
    }
  };

  // Handle Batch Import
  const handleBatchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!batchText.trim()) {
      setErrorMsg('Teks CSV / Batch tidak boleh kosong.');
      return;
    }

    setIsImporting(true);

    try {
      const res = await fetch('/api/admin/master-users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'batch',
          batch_text: batchText
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSuccessMsg(data.message);
      setBatchText('');
      fetchUsers();
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal meng-import batch data.');
    } finally {
      setIsImporting(false);
    }
  };

  // Handle Delete
  const handleDelete = async (code: string) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus UserID "${code}" dari Master Data?`)) return;

    try {
      const res = await fetch(`/api/admin/master-users?code=${encodeURIComponent(code)}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSuccessMsg(data.message);
      fetchUsers();
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal menghapus UserID.');
    }
  };

  // Filtered Users
  const filteredUsers = users.filter((u) => {
    const matchesSearch =
      u.user_id_code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.full_name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'registered'
        ? u.is_registered
        : !u.is_registered;

    return matchesSearch && matchesStatus;
  });

  // Calculate statistics
  const totalCount = users.length;
  const registeredCount = users.filter((u) => u.is_registered).length;
  const pendingCount = totalCount - registeredCount;

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      <AdminNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Title Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#3673FC]/15 border border-[#3673FC]/30 text-[11px] font-bold text-[#3673FC] mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Whitelist Master Data Registrasi</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-header)]">
              Kelola Master Data UserID
            </h1>
            <p className="text-[var(--text-desc)] text-xs sm:text-sm mt-1 font-medium">
              Daftarkan kode UserID unik yang diizinkan untuk membuat akun member di LMS TakumiSSW.
            </p>
          </div>

          <button
            onClick={fetchUsers}
            className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-[var(--text-header)] text-xs font-bold border border-[var(--border-main)] transition-all flex items-center gap-2 cursor-pointer shadow-sm"
          >
            <RefreshCw className="w-4 h-4 text-[#3673FC]" />
            <span>Refresh Data</span>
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

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-[var(--border-main)] flex items-center gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-[#3673FC]/15 border border-[#3673FC]/30 text-[#3673FC] flex items-center justify-center">
              <KeyRound className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-[var(--text-desc)]">Total UserID Terdaftar</div>
              <div className="text-2xl font-extrabold text-[var(--text-header)] mt-0.5">{totalCount}</div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-[var(--border-main)] flex items-center gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-[var(--text-desc)]">Sudah Punya Akun</div>
              <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">{registeredCount}</div>
            </div>
          </div>

          <div className="glass-panel p-5 rounded-2xl border border-[var(--border-main)] flex items-center gap-4 shadow-sm">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-500 dark:text-amber-400 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-xs font-bold text-[var(--text-desc)]">Slot Belum Dipakai</div>
              <div className="text-2xl font-extrabold text-amber-500 dark:text-amber-400 mt-0.5">{pendingCount}</div>
            </div>
          </div>
        </div>

        {/* Form Add / Import Section */}
        <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] shadow-sm">
          <div className="flex items-center gap-2 border-b border-[var(--border-main)] pb-4 mb-5">
            <button
              onClick={() => setActiveTab('single')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'single'
                  ? 'btn-brand-primary'
                  : 'text-[var(--text-desc)] hover:text-[var(--text-header)] hover:bg-[var(--border-main)]'
              }`}
            >
              <UserPlus className="w-4 h-4" />
              <span>Tambah 1 UserID Baru</span>
            </button>
            <button
              onClick={() => setActiveTab('batch')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'batch'
                  ? 'btn-brand-primary'
                  : 'text-[var(--text-desc)] hover:text-[var(--text-header)] hover:bg-[var(--border-main)]'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Import Batch (CSV / Banyak Data)</span>
            </button>
          </div>

          {activeTab === 'single' ? (
            <form onSubmit={handleSingleSubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                  Kode UserID Unik <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: TG2-2026-005"
                  value={singleCode}
                  onChange={(e) => setSingleCode(e.target.value)}
                  className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl px-3.5 py-2 text-sm text-[var(--text-header)] placeholder-[var(--text-muted)] font-mono focus:outline-none focus:border-[#3673FC] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                  Nama Lengkap Peserta <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Nama calon peserta"
                  value={singleName}
                  onChange={(e) => setSingleName(e.target.value)}
                  className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl px-3.5 py-2 text-sm text-[var(--text-header)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#3673FC] transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                  Catatan / Keterangan (Opsional)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Misal: Batch 2 / Eks-TG1"
                    value={singleNote}
                    onChange={(e) => setSingleNote(e.target.value)}
                    className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl px-3.5 py-2 text-sm text-[var(--text-header)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#3673FC] transition-all"
                  />
                  <button
                    type="submit"
                    disabled={isAdding}
                    className="px-4 py-2 rounded-xl btn-brand-primary text-xs shrink-0 transition-all cursor-pointer shadow-md disabled:opacity-50"
                  >
                    {isAdding ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Tambah'}
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <form onSubmit={handleBatchSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1">
                  Tempelkan Teks CSV (Format per baris: <code className="text-[#3673FC] font-mono">UserID, Nama Lengkap, Catatan</code>)
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder={`TG2-2026-010, Ahmad Fauzi, Batch 2\nTG2-2026-011, Rina Kartika, Batch 2\nTG2-2026-012, Doni Setiawan, Magang 3-gou`}
                  value={batchText}
                  onChange={(e) => setBatchText(e.target.value)}
                  className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl p-3 text-xs text-[var(--text-header)] placeholder-[var(--text-muted)] font-mono focus:outline-none focus:border-[#3673FC] transition-all"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={isImporting}
                  className="px-5 py-2.5 rounded-xl btn-brand-primary text-xs transition-all flex items-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
                >
                  {isImporting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Meng-import Data...</span>
                    </>
                  ) : (
                    <>
                      <UploadCloud className="w-4 h-4" />
                      <span>Proses Import Batch</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Search & Table Section */}
        <div className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h3 className="text-base font-bold text-[var(--text-header)] flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#3673FC]" />
              <span>Daftar Whitelist UserID ({filteredUsers.length})</span>
            </h3>

            {/* Filter controls */}
            <div className="flex items-center gap-3">
              {/* Search input */}
              <div className="relative">
                <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari UserID / Nama..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-48 sm:w-60 bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[var(--text-header)] placeholder-[var(--text-muted)] focus:outline-none focus:border-[#3673FC] transition-all"
                />
              </div>

              {/* Status Select */}
              <select
                value={statusFilter}
                onChange={(e: any) => setStatusFilter(e.target.value)}
                className="bg-[var(--bg-subcard)] border border-[var(--border-main)] text-xs text-[var(--text-desc)] rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#3673FC] transition-all cursor-pointer font-medium"
              >
                <option value="all">Semua Status</option>
                <option value="registered">Terdaftar</option>
                <option value="pending">Belum Dipakai</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto border border-[var(--border-main)] rounded-xl">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[var(--bg-subcard)] text-[var(--text-desc)] text-[11px] uppercase tracking-wider border-b border-[var(--border-main)] font-bold">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">UserID Unik</th>
                  <th className="py-3 px-4">Nama Lengkap Peserta</th>
                  <th className="py-3 px-4">Catatan</th>
                  <th className="py-3 px-4">Status Registrasi</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-main)] text-xs font-medium">
                {isLoading ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[var(--text-muted)]">
                      <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2 text-[#3673FC]" />
                      Memuat data Master Users...
                    </td>
                  </tr>
                ) : filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[var(--text-muted)]">
                      Tidak ada data UserID yang cocok.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user, idx) => (
                    <tr key={user.id || user.user_id_code} className="hover:bg-[var(--bg-subcard)] transition-colors">
                      <td className="py-3 px-4 text-[var(--text-muted)] font-mono">{idx + 1}</td>
                      <td className="py-3 px-4 font-mono font-bold text-[#3673FC]">
                        {user.user_id_code}
                      </td>
                      <td className="py-3 px-4 font-bold text-[var(--text-header)]">
                        {user.full_name}
                      </td>
                      <td className="py-3 px-4 text-[var(--text-desc)]">
                        {user.note || '-'}
                      </td>
                      <td className="py-3 px-4">
                        {user.is_registered ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Terdaftar</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                            <Clock className="w-3 h-3" />
                            <span>Belum Dipakai</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          onClick={() => handleDelete(user.user_id_code)}
                          className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-600 hover:bg-rose-500/10 transition-all cursor-pointer"
                          title="Hapus dari Master Data"
                        >
                          <Trash2 className="w-4 h-4" />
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
    </div>
  );
}
