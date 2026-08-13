import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { INITIAL_MODULES } from '@/lib/data/modules-data';
import { INITIAL_CBT_EXAM, INITIAL_CBT_QUESTIONS } from '@/lib/data/cbt-data';

export async function GET() {
  try {
    const supabase = await createClient();

    // Seed Master Allowed Users
    await supabase.from('master_allowed_users').upsert([
      { user_id_code: 'TG2-2026-001', full_name: 'Budi Santoso', note: 'Batch 1' },
      { user_id_code: 'TG2-2026-002', full_name: 'Siti Rahma', note: 'Batch 1' },
      { user_id_code: 'TG2-ADMIN-01', full_name: 'Admin Utama', note: 'Admin LMS' }
    ], { onConflict: 'user_id_code' });

    // Seed CBT Exam & Questions
    await supabase.from('cbt_exams').upsert([INITIAL_CBT_EXAM], { onConflict: 'id' });
    await supabase.from('questions').upsert(INITIAL_CBT_QUESTIONS, { onConflict: 'id' });

    return NextResponse.json({
      success: true,
      message: 'Seed data awal berhasil dimasukkan ke database Supabase!'
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Gagal menjalankan seeding data.' },
      { status: 500 }
    );
  }
}
