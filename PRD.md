# 📘 Product Requirements Document (PRD)
# TakumiSSW - LMS Tokutei Ginou Type 2 Manufaktur

---

## 1. Executive Summary

**TakumiSSW** adalah platform *Learning Management System* (LMS) interaktif, *mobile-first*, dan ber-performa tinggi yang dirancang khusus untuk membantu pekerja/calon tenaga kerja Indonesia di Jepang melampaui Ujian Resmi **Tokutei Ginou Type 2 (特定技能2号 - SSW TG2) Sektor Manufaktur (製造業 - Seizougyou)**.

Website ini mengintegrasikan materi khusus K3 & 5S, istilah teknis permesinan/pengelasan, latihan baca gambar teknik, **Flashcard Spaced Repetition System (SRS)**, **Simulasi Ujian CBT (Computer Based Test)** dengan *double-shuffling*, serta **AI-Assisted Question Generator** untuk mengotomatisasi pembuatan bank soal dari dokumen modul mentah.

---

## 2. Problem Statement & Target Persona

### 2.1 Masalah Utama (Problem Statement)
* **Tingkat Kesulitan Tinggi**: Ujian TG2 membutuhkan standar bahasa Jepang teknis setara N3–N2 dan pemahaman mendalam tentang standar keselamatan pabrik Jepang.
* **Keterbatasan Waktu Belajar**: Calon peserta mayoritas adalah pekerja shift di pabrik Jepang (8–12 jam kerja/hari) dengan akses terbatas ke laptop, sehingga membutuhkan media belajar *mobile-friendly* bernutrisi tinggi dalam durasi 5–10 menit (*micro-learning*).
* **Latihan CBT Kurang Realistis**: Kurangnya simulasi ujian berbasis komputer yang mirip dengan format resmi Prometric Jepang lengkap dengan limit pemutaran audio *choukai* dan zoom gambar teknik.

### 2.2 User Persona
* **Target Utama**: Pekerja Indonesia berstatus eks-TG1 (SSW 1) atau eks-Magang (Jisshusei 3-gou) di Jepang berusia 21–35 tahun.
* **Perangkat Utama**: Smartphone (iOS & Android).
* **Waktu Penggunaan**: Di kereta saat komuter, jam istirahat pabrik, atau malam hari sebelum tidur (membutuhkan *Dark Mode*).

---

## 3. Product Vision & Success Metrics (KPIs)

* **Visi Produk**: Menjadi LMS persiapan Tokutei Ginou Type 2 Manufaktur #1 di Indonesia yang dapat diakses 100% gratis dengan pengalaman pengguna setara aplikasi edukasi global.
* **Metrik Keberhasilan (KPIs)**:
  1. **Tingkat Kelulusan CBT**: > 80% pengguna aktif mencapai skor kelulusan (>= 65%) pada simulasi CBT di LMS.
  2. **Daily Active Streak**: Rata-rata sesi latihan harian minimal 3-5 hari per minggu per member.
  3. **Efisiensi Pembuatan Soal**: Admin mampu meng-generate 20+ soal baru beserta audio/pembahasan dalam waktu < 2 menit menggunakan AI Generator.

---

## 4. Peran Pengguna (User Roles & Permissions)

| Fitur / Akses | Member (Siswa) | Admin (Pengelola) |
| :--- | :---: | :---: |
| Registrasi via Whitelist `UserID` | ❌ (Hanya input `UserID` valid) | ✅ (Input Master Data `UserID`) |
| Akses Modul Pembelajaran & Flashcard SRS | ✅ | ✅ |
| Mengerjakan Ujian CBT & Melihat Hasil | ✅ | ✅ |
| Mengelola Master Data `UserID` (`/admin/master-users`) | ❌ | ✅ |
| Mengelola Modul & Bank Soal (`/admin/questions`) | ❌ | ✅ |
| Menjalankan AI Question Generator (`/admin/generator`) | ❌ | ✅ |
| Mengubah Role User & Analytics (`/admin/users`) | ❌ | ✅ |

---

## 5. Spesifikasi Fitur Utama (Detailed Feature Specifications)

### 5.1 Sistem Registrasi Terproteksi (Whitelist Master Data UserID)
* **Tujuan**: Memastikan hanya pengguna berwenang yang memiliki `UserID` Unik yang didaftarkan oleh Admin yang dapat membuat akun.
* **Ketentuan Teknis**:
  * Form registrasi meminta: `UserID Unik` (misal: `TG2-2026-001`), Nama Lengkap, Email, Password.
  * Backend memverifikasi `UserID Unik` ke tabel `master_allowed_users`.
  * Jika `UserID` **TIDAK ADA** ➔ Error: *"UserID tidak terdaftar di sistem. Silakan hubungi Admin."*
  * Jika `UserID` **SUDAH TERPAKAI (`is_registered = true`)** ➔ Error: *"UserID ini sudah terpakai untuk akun lain."*
  * Jika valid ➔ Akun Supabase Auth dibuat dan status `is_registered` diubah menjadi `true`.

### 5.2 Modul Pembelajaran & Kamus Kanji Teknis (Vocab Bank)
* **Kategori Modul**:
  1. K3 & Keselamatan Pabrik (安全衛生 - *Anzen Eisei* & 5S).
  2. Sub-sektor Permesinan (*Machining* / 機械加工).
  3. Sub-sektor Pengelasan (*Welding* / 溶接).
  4. Gambar Teknik & SOP Pabrik (作業手順書・図面読解).
* **Interactive Tooltip**: Kanji teknis di dalam materi dapat diklik untuk menampilkan arti, furigana, audio pelafalan, dan contoh kalimat.

### 5.3 Flashcard SRS (Spaced Repetition System)
* **Algoritma**: Modifikasi Sistem Leitner 5 Kotak (Box 1: Hari ini, Box 2: +1 hari, Box 3: +3 hari, Box 4: +7 hari, Box 5: +14 hari).
* **Pengalaman Pengguna**: Efek kartu *3D Flip*, tombol pemutar audio pelafalan Jepang, serta tombol pilihan respons (*Lupa / Ragu / Hafal*).

### 5.4 CBT Exam Simulator (Computer Based Test)
* **Aturan Ujian**:
  * Timer hitung mundur real-time (default: 60 menit).
  * Sistem *Double-Shuffling*: Soal diacak & Opsi Jawaban (A, B, C, D) diacak posisinya secara otomatis.
  * Fitur Penanda Soal (*Flag / Ragu-Ragu*).
  * Palette Nomor Soal dengan warna status (Abu-Abu: Belum, Biru: Sudah, Kuning: Ragu).
  * Pemutar Audio *Choukai* dengan batas maksimal pemutaran (maks. 2x).
  * Viewer Gambar Teknik dengan fitur *Click-to-Zoom* (Modal).
* **Halaman Hasil**:
  * Persentase skor akhir & Status *LULUS / GAGAL*.
  * Progress Bar breakdown nilai per kategori sub-sektor.
  * Pembahasan lengkap setiap nomor soal beserta penjelasan kanji dan tata bahasa.

### 5.5 AI-Assisted Question Generator (Khusus Admin)
* **Fungsi**: Memproses file modul mentah (PDF/Teks) menggunakan **Google Gemini AI API** untuk men-generate:
  * Soal Teks Pilihan Ganda + Kunci Jawaban + Pembahasan.
  * Naskah Audio *Choukai* yang dikonversi ke suara `.mp3` menggunakan mesin Text-to-Speech (TTS) Bahasa Jepang.
  * Penautan gambar dari modul ke soal yang sesuai.

---

## 6. Technical Architecture & Database Schema

### 6.1 Tech Stack (100% Gratis Tier)
* **Frontend**: Next.js 14/15 (App Router), TypeScript, Tailwind CSS, Lucide React Icons.
* **Backend & Database**: Supabase (PostgreSQL Database, Supabase Auth, Supabase Storage).
* **AI & Media Services**: Google Gemini API (Free Tier), Google TTS Engine / Edge-TTS.
* **Hosting & Deployment**: Vercel (Production deployment dengan SSL otomatis).

### 6.2 Schema Database (Entity Relationship)

```sql
-- Roles Enum
CREATE TYPE user_role AS ENUM ('member', 'admin');

-- 1. Whitelist Master Data
CREATE TABLE master_allowed_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id_code TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  note TEXT,
  is_registered BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Profiles Table
CREATE TABLE profiles (
  id UUID REFERENCES auth.users PRIMARY KEY,
  user_id_code TEXT UNIQUE REFERENCES master_allowed_users(user_id_code),
  full_name TEXT NOT NULL,
  role user_role DEFAULT 'member',
  target_exam_date DATE,
  is_premium BOOLEAN DEFAULT FALSE,
  current_streak INT DEFAULT 0,
  last_study_date DATE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Modules
CREATE TABLE modules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  description TEXT,
  level TEXT DEFAULT 'N3-N2',
  order_index INT NOT NULL,
  icon TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Flashcards
CREATE TABLE flashcards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  module_id UUID REFERENCES modules(id) ON DELETE CASCADE,
  kanji TEXT NOT NULL,
  furigana TEXT NOT NULL,
  indonesian_meaning TEXT NOT NULL,
  sample_sentence_jp TEXT,
  sample_sentence_id TEXT,
  audio_url TEXT,
  image_url TEXT
);

-- 5. User Flashcard Progress (SRS)
CREATE TABLE user_flashcard_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  flashcard_id UUID REFERENCES flashcards(id) ON DELETE CASCADE,
  box_level INT DEFAULT 1,
  next_review_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_reviewed_at TIMESTAMP WITH TIME ZONE
);

-- 6. CBT Exams & Questions
CREATE TABLE cbt_exams (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  duration_minutes INT DEFAULT 60,
  pass_grade_percentage INT DEFAULT 65,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cbt_exam_id UUID REFERENCES cbt_exams(id) ON DELETE CASCADE,
  module_category TEXT NOT NULL,
  question_text TEXT NOT NULL,
  image_url TEXT,
  audio_url TEXT,
  options JSONB NOT NULL,
  correct_option_id TEXT NOT NULL,
  explanation TEXT NOT NULL,
  explanation_kanji JSONB
);

-- 7. Exam Attempts
CREATE TABLE cbt_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  cbt_exam_id UUID REFERENCES cbt_exams(id) ON DELETE CASCADE,
  score INT NOT NULL,
  is_passed BOOLEAN NOT NULL,
  category_scores JSONB NOT NULL,
  user_answers JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

---

## 7. UI/UX Design Guidelines

* **Mobile-First Approach**: Seluruh tata letak komponen dirancang untuk kenyamanan pengoperasian satu tangan di smartphone.
* **Dark Mode Preference**: Menggunakan tema gelap (*Sleek Dark Theme*) berbasis Slate/Zinc dengan aksen warna Cyan/Indigo untuk mengurangi kelelahan mata saat belajar di malam hari.
* **Aksessibilitas Kanji**: Setiap kanji di judul modul atau kuis wajib disertai *furigana* (huruf hiragana kecil di atasnya) atau penjelas langsung.

---

## 8. Development & Release Roadmap

| Phase | Duration | Scope | Deliverables |
| :--- | :--- | :--- | :--- |
| **Phase 1** | Week 1 | Environment Setup & Authentication | Next.js setup, Supabase Client, Schema DB, Whitelist Register Flow |
| **Phase 2** | Week 2 | Core Member Experience | Dashboard, Course Modules, Flashcard SRS Engine with Audio Player |
| **Phase 3** | Week 3 | CBT Simulator Engine | Real-time Timer, Double Shuffling, Flagging, Result & Review Page |
| **Phase 4** | Week 4 | Admin Portal & AI Generator | `/admin/master-users`, `/admin/questions`, AI Generator API (Gemini) |
| **Phase 5** | Week 5 | Testing, Seed Data & Deployment | E2E Testing, Seed Soal Real SSW TG2, Vercel Production Deployment |

---

*Dokumen PRD ini sah dijadikan panduan utama pengembangan proyek TakumiSSW.*
