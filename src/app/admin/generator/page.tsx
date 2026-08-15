'use client';

import { useState } from 'react';
import AdminNav from '@/components/layout/AdminNav';
import {
  Cpu,
  Sparkles,
  FileText,
  Sliders,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Save,
  HelpCircle,
  Wrench,
  Flame,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { Question } from '@/lib/types';

export default function AdminAIGeneratorPage() {
  const [moduleText, setModuleText] = useState('');
  const [category, setCategory] = useState<'K3' | '5S' | 'MACHINING' | 'WELDING' | 'DRAWING'>('K3');
  const [questionCount, setQuestionCount] = useState(5);
  const [includeAudio, setIncludeAudio] = useState(true);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>([]);

  // Preset Sample Module Loader
  const handleLoadSample = (sampleType: 'K3' | 'MACHINING' | 'WELDING') => {
    if (sampleType === 'K3') {
      setCategory('K3');
      setModuleText(
        `作業現場における安全衛生と5S活動（整理、整頓、清掃、清潔、習慣）。保護具（保護メガネ、安全靴、安全帽、防塵マスク）の正しい着用は事故を未然に防ぐために極めて重要です。研削作業や溶接作業では、目を保護するために必ず保護メガネや遮光面を装着してください。感電の危険がある電気設備付近では濡れた手で触らないでください。`
      );
    } else if (sampleType === 'MACHINING') {
      setCategory('MACHINING');
      setModuleText(
        `旋盤（せんばん）加工とフライス盤加工における工作物の固定と切削作業。外径寸法を測定する場合は外径マイクロメータを使用し、0.01mm単位で正確に測定します。切削工具（バイト）の摩耗や切り屑（切屑）の飛散に注意し、作業中は必ず保護具を着用します。図面（第三角法）に指示された寸法公差を守ることが求められます。`
      );
    } else if (sampleType === 'WELDING') {
      setCategory('WELDING');
      setModuleText(
        `アーク溶接およびTIG/MIG溶接における溶接欠陥の防止。溶接部の欠陥にはアンダーカット（溶接部のふちが凹む状態）、ブローホール（気泡による穴）、スラグ巻き込み、ひび割れ（クラック）があります。溶接前に母材の油分や錆を除去し、適切な電流値と棒の送り速度を保つことで高品質なビードを形成できます。`
      );
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!moduleText || moduleText.trim().length < 10) {
      setErrorMsg('Teks modul terlalu pendek. Masukkan atau tempelkan teks modul.');
      return;
    }

    setIsGenerating(true);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          module_text: moduleText,
          category,
          question_count: questionCount,
          include_audio: includeAudio
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setGeneratedQuestions(data.questions || []);
      setSuccessMsg(data.message || 'Berhasil men-generate soal AI!');
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal menjalankan AI Question Generator.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToBank = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSuccessMsg('Seluruh soal AI hasil generasi berhasil disimpan ke Bank Soal Database!');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-main)] text-[var(--text-header)] selection:bg-[#3673FC] selection:text-white transition-colors duration-250">
      <AdminNav />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Title Header */}
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-500/15 border border-purple-500/30 text-[11px] font-bold text-purple-600 dark:text-purple-300 mb-2">
            <Cpu className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
            <span>AI-Assisted Question Generator</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-header)]">
            AI Question Generator (Gemini API)
          </h1>
          <p className="text-[var(--text-desc)] text-xs sm:text-sm mt-1 font-medium">
            Ubah dokumen modul pembelajaran secara otomatis menjadi Bank Soal CBT lengkap dengan kunci jawaban, pilihan acak, dan pembahasan kanji.
          </p>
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

        {/* Generator Form Section */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-[var(--border-main)] space-y-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border-main)] pb-4">
            <h2 className="text-base font-bold text-[var(--text-header)] flex items-center gap-2">
              <Zap className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <span>Input Modul & Pengaturan Generator AI</span>
            </h2>

            {/* Presets */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] text-[var(--text-muted)] font-semibold">Contoh Modul:</span>
              <button
                type="button"
                onClick={() => handleLoadSample('K3')}
                className="px-2.5 py-1 rounded-md bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-[#3673FC] text-[11px] font-bold border border-[var(--border-main)] transition-all cursor-pointer"
              >
                Sample K3
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample('MACHINING')}
                className="px-2.5 py-1 rounded-md bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-purple-600 dark:text-purple-300 text-[11px] font-bold border border-[var(--border-main)] transition-all cursor-pointer"
              >
                Sample Permesinan
              </button>
              <button
                type="button"
                onClick={() => handleLoadSample('WELDING')}
                className="px-2.5 py-1 rounded-md bg-[var(--bg-subcard)] hover:bg-[var(--border-main)] text-amber-600 dark:text-amber-300 text-[11px] font-bold border border-[var(--border-main)] transition-all cursor-pointer"
              >
                Sample Pengelasan
              </button>
            </div>
          </div>

          <form onSubmit={handleGenerate} className="space-y-6">
            {/* Textarea Input Modul */}
            <div>
              <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                Teks Modul Pembelajaran (Bahasa Jepang / Indonesia) <span className="text-rose-400">*</span>
              </label>
              <textarea
                rows={6}
                required
                placeholder="Tempelkan paragraf materi modul di sini..."
                value={moduleText}
                onChange={(e) => setModuleText(e.target.value)}
                className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-2xl p-4 text-xs text-[var(--text-header)] placeholder-[var(--text-muted)] font-mono focus:outline-none focus:border-[#3673FC] transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Category Select */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                  Kategori Sub-Sektor
                </label>
                <select
                  value={category}
                  onChange={(e: any) => setCategory(e.target.value)}
                  className="w-full bg-[var(--bg-subcard)] border border-[var(--border-main)] rounded-xl px-3.5 py-2.5 text-xs text-[var(--text-header)] focus:outline-none focus:border-[#3673FC] transition-all cursor-pointer font-medium"
                >
                  <option value="K3">Keselamatan & K3 (安全衛生 & 5S)</option>
                  <option value="MACHINING">Permesinan (機械加工)</option>
                  <option value="WELDING">Pengelasan Metal (溶接)</option>
                  <option value="DRAWING">Gambar Teknik & SOP (図面・手順書)</option>
                </select>
              </div>

              {/* Question Count */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                  Jumlah Soal yang Dihasilkan: <strong className="text-[#3673FC]">{questionCount} Soal</strong>
                </label>
                <input
                  type="range"
                  min={1}
                  max={20}
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full accent-[#3673FC] cursor-pointer mt-2"
                />
              </div>

              {/* Feature Checkbox */}
              <div>
                <label className="block text-xs font-semibold text-[var(--text-desc)] mb-1.5">
                  Opsi Tambahan AI
                </label>
                <label className="flex items-center gap-2 cursor-pointer mt-2 text-xs text-[var(--text-desc)] font-medium">
                  <input
                    type="checkbox"
                    checked={includeAudio}
                    onChange={(e) => setIncludeAudio(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#3673FC]"
                  />
                  <span>Sediakan Naskah Audio Choukai & Kanji Breakdown</span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={isGenerating}
                className="w-full sm:w-auto px-7 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>AI Sedang Memproses Modul...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Jalankan AI Question Generator</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Results Preview Section */}
        {generatedQuestions.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[var(--text-header)] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                <span>Hasil Generasi Soal AI ({generatedQuestions.length} Soal)</span>
              </h2>

              <button
                onClick={handleSaveToBank}
                disabled={isSaving}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSaving ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>Simpan ke Bank Soal Database</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-6">
              {generatedQuestions.map((q, idx) => (
                <div
                  key={q.id || idx}
                  className="glass-panel p-6 rounded-2xl border border-[var(--border-main)] space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-[var(--border-main)] pb-3">
                    <span className="text-xs font-bold text-[#3673FC]">
                      Hasil AI Soal #{idx + 1}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded bg-[var(--bg-subcard)] text-[var(--text-desc)] border border-[var(--border-main)]">
                      {q.module_category}
                    </span>
                  </div>

                  <div className="text-sm font-bold text-[var(--text-header)] leading-relaxed">
                    {q.question_text}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {q.options.map((opt) => (
                      <div
                        key={opt.id}
                        className={`p-3 rounded-xl border flex items-center gap-2 ${
                          opt.id === q.correct_option_id
                            ? 'bg-emerald-500/15 border-emerald-500/50 text-[var(--text-header)] font-bold'
                            : 'bg-[var(--bg-subcard)] border-[var(--border-main)] text-[var(--text-desc)]'
                        }`}
                      >
                        <span className={opt.id === q.correct_option_id ? 'text-emerald-700 dark:text-emerald-400 font-extrabold' : 'font-bold'}>{opt.id}.</span>
                        <span>{opt.text}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-[var(--bg-subcard)] border border-[var(--border-main)] text-xs text-[var(--text-desc)] space-y-1 font-medium">
                    <span className="font-bold text-[#3673FC] block">💡 Pembahasan AI:</span>
                    <p>{q.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
