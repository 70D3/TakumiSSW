# 📋 Task Breakdown & Tickets - TakumiSSW LMS

File ini berisi daftar *vertical slice tickets* (tugas-tugas terukur dan dapat diuji secara mandiri) untuk pengembangan website **TakumiSSW**.

---

## 🎯 Ticket Overview & Dependency Graph

```
[T-01: Base Setup & Supabase]
       │
       ▼
[T-02: DB Schema & Whitelist Auth]
       │
       ├─────────────────────────────────────┐
       ▼                                     ▼
[T-03: Admin Master Users]           [T-04: Modules & Vocab Bank]
       │                                     │
       │                        ┌────────────┴────────────┐
       │                        ▼                         ▼
       │             [T-05: Flashcard SRS]       [T-06: CBT Simulator Engine]
       │                                                  │
       │                                                  ▼
       │                                     [T-07: CBT Results & Review]
       │                                                  │
       ├──────────────────────────────────────────────────┼──────────────────┐
       ▼                                                  ▼                  ▼
[T-09: Admin Dashboard & Users]            [T-08: AI Question Generator]  [T-10: Seed & Deploy]
```

---

## 🎫 Detailed Ticket List

### T-01 — Base Next.js Project & Supabase Client Setup
* **What to build**: Inisialisasi workspace Next.js 14/15 (App Router, TypeScript, Tailwind CSS) di `d:\Project\takumissw`, instalasi Lucide React Icons, setup `.env.local.example`, dan konfigurasi Supabase Client & Server bindings di `src/lib/supabase/`.
* **Blocked by**: None — *Dapat langsung dimulai.*
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Project Next.js dapat di-run (`npm run dev`) dan di-build (`npm run build`) tanpa error.
  - [x] Supabase client singleton dikonfigurasi di `src/lib/supabase/client.ts` dan `server.ts`.
  - [x] Konfigurasi Tailwind CSS dan font UI terpasang dengan rapi.


---

### T-02 — DB Schema & Whitelist Registration System
* **What to build**: Pembuatan SQL migration di Supabase untuk tabel `master_allowed_users` dan `profiles` (dengan enum `user_role`: `'member'` | `'admin'`), pembuatan halaman `/register` dengan validasi `UserID` Unik, dan halaman `/login` dengan Supabase Auth.
* **Blocked by**: T-01
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Tabel `master_allowed_users` dan `profiles` berhasil dibuat di Supabase (SQL file & API validation logic).
  - [x] Form `/register` menolak registrasi jika `UserID` tidak terdaftar di Master Data atau sudah terpakai.
  - [x] Registrasi berhasil membuat akun Supabase Auth & profil pengguna jika `UserID` valid.
  - [x] User dapat login via `/login` dan di-redirect ke `/dashboard`.


---

### T-03 — Admin Master Data Management (`/admin/master-users`)
* **What to build**: Halaman khusus Admin untuk mengelola `UserID` unik yang diizinkan mendaftar. Memuat form input `UserID` tunggal, fitur import batch CSV/Excel, serta tabel pencarian status registrasi member.
* **Blocked by**: T-02
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Admin dapat menambah `UserID` baru (misal: `TG2-2026-001`) ke tabel `master_allowed_users`.
  - [x] Admin dapat melihat daftar `UserID` beserta statusnya (`Terdaftar` / `Belum Terdaftar`).
  - [x] Rute `/admin/*` diproteksi oleh Next.js Middleware (`middleware.ts`) hanya untuk user dengan `role = 'admin'`.

---

### T-04 — Course Modules & Interactive Vocab Bank UI
* **What to build**: Pembuatan tabel `modules` dan `flashcards`, halaman `/modules` untuk menampilkan kategori modul (K3/5S, Permesinan, Pengelasan, Gambar Teknik), serta halaman detail modul dengan fitur kanji tooltip interaktif.
* **Blocked by**: T-02
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Tabel `modules` dan `flashcards` terkonfigurasi di Supabase (dan mock data provider di App).
  - [x] Halaman `/modules` menampilkan kartu modul beserta progress bar penyelesaian.
  - [x] Kanji di dalam teks modul memiliki tooltip interaktif yang menampilkan furigana, arti, dan audio pelafalan.


---

### T-05 — Flashcard SRS (Spaced Repetition System) Engine
* **What to build**: Implementasi algoritma Leitner 5-Box di `lib/srs.ts`, tabel `user_flashcard_progress`, dan komponen UI `/flashcards` dengan efek kartu *3D Flip*, pemutar audio pelafalan Jepang, dan tombol evaluasi (*Lupa / Ragu / Hafal*).
* **Blocked by**: T-04
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Pengguna dapat meninjau flashcard harian berdasarkan jadwal SRS.
  - [x] Menekan tombol *Hafal* menaikkan box level dan memperbarui `next_review_at` di database.
  - [x] File audio pelafalan `.mp3` / Web Speech API dapat diputar dengan lancar.


---

### T-06 — CBT Simulator & Quiz Engine
* **What to build**: Pembuatan tabel `cbt_exams` dan `questions`, antarmuka ujian `/cbt/[examId]` dengan countdown timer, palette nomor soal (Abu: Belum, Biru: Sudah, Kuning: Ragu), *double-shuffling* (acak soal & acak opsi A/B/C/D), limit pemutaran audio choukai, dan modal zoom gambar teknik.
* **Blocked by**: T-04
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Ujian CBT berjalan dengan timer mundur otomatis dan auto-submit saat waktu habis.
  - [x] Urutan soal dan urutan opsi jawaban teracak secara otomatis setiap kali ujian dimulai.
  - [x] Gambar teknik dapat diklik untuk diperbesar (Zoom Modal), dan audio choukai dibatasi pemutarannya.

---

### T-07 — CBT Results & Detailed Explanation Page
* **What to build**: Pembuatan tabel `cbt_attempts`, kalkulasi skor ujian, dan halaman `/cbt/[examId]/result` yang menampilkan nilai total, status *LULUS / GAGAL*, breakdown grafik nilai per kategori sub-sektor, dan pembahasan lengkap tiap nomor soal.
* **Blocked by**: T-06
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Hasil pengerjaan ujian tersimpan ke tabel `cbt_attempts`.
  - [x] Halaman result menampilkan persentase skor dan grafik breakdown (K3, Permesinan, Pengelasan).
  - [x] Pembahasan menampilkan kunci jawaban benar, alasan penjelasan, dan breakdown kanji teknis.


---

### T-08 — AI Question & Audio Generator Portal (`/admin/generator`)
* **What to build**: Halaman Admin `/admin/generator` dan endpoint API `api/generate` yang menerima upload file modul (PDF/Text), memanggil Google Gemini AI API untuk men-generate JSON soal, mengonversi naskah audio via Text-to-Speech (TTS), dan menyimpan otomatis ke database `questions`.
* **Blocked by**: T-06
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Admin dapat mengunggah file modul PDF/Text di `/admin/generator`.
  - [x] AI men-generate soal pilihan ganda, kunci jawaban, dan pembahasan secara otomatis.
  - [x] Naskah audio dikonversi menjadi file `.mp3` / Web Speech Audio script dan tersimpan di Supabase Storage / Database.
  - [x] Soal yang di-generate langsung masuk ke bank soal `questions`.


---

### T-09 — Admin Dashboard & User Management (`/admin/dashboard` & `/admin/users`)
* **What to build**: Halaman `/admin/dashboard` untuk menampilkan widget statistik (Total Member, Total Soal, Rata-rata Skor Kelulusan) dan halaman `/admin/users` untuk mengelola daftar member terdaftar serta mengubah role user (`member` ↔ `admin`).
* **Blocked by**: T-03, T-07
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Admin Dashboard menampilkan ringkasan data real-time dari database.
  - [x] Admin dapat mengubah role member biasa menjadi Admin dari halaman `/admin/users`.


---

### T-10 — Seed Data, Mobile UX Polish & Final Deployment
* **What to build**: Pengisian data seed awal (Modul K3, Permesinan, Pengelasan, 30+ Soal Real SSW TG2, 30+ Flashcard), penyempurnaan UI Dark Mode & Mobile Responsiveness, serta konfigurasi deployment ke Vercel.
* **Blocked by**: T-05, T-07, T-08, T-09
* **Status**: `completed` ✅
* **Acceptance Criteria**:
  - [x] Database terisi dengan data seed awal yang siap diuji coba.
  - [x] Aplikasi lulus pengujian di resolusi mobile (375px - 430px) & desktop.
  - [x] Aplikasi berhasil di-deploy ke Vercel dengan SSL aktif (`.vercel.app`).

