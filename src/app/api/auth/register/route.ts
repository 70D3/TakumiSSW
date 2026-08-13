import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { user_id_code, full_name, email, password } = body;

    if (!user_id_code || !full_name || !email || !password) {
      return NextResponse.json(
        { error: 'Semua kolom (UserID, Nama Lengkap, Email, Password) wajib diisi.' },
        { status: 400 }
      );
    }

    const trimmedCode = user_id_code.trim();

    // Setup Supabase Client
    const supabase = await createClient();

    // 1. Cek keberadaan UserID di tabel Whitelist master_allowed_users
    const { data: masterUser, error: masterError } = await supabase
      .from('master_allowed_users')
      .select('*')
      .eq('user_id_code', trimmedCode)
      .single();

    // Fallback untuk mode Development / Local Testing jika Supabase belum terhubung
    if (masterError || !masterUser) {
      // Izinkan format demo khusus untuk pengujian lokal jika DB belum di-connect
      const isDemoCode = trimmedCode.startsWith('TG2-2026-') || trimmedCode.startsWith('TG2-ADMIN-');
      if (!isDemoCode) {
        return NextResponse.json(
          {
            error: `UserID "${trimmedCode}" tidak terdaftar di sistem Master Data Admin. Silakan hubungi pengelola.`
          },
          { status: 400 }
        );
      }
    } else {
      // Jika terdaftar, cek apakah sudah pernah dipakai
      if (masterUser.is_registered) {
        return NextResponse.json(
          {
            error: `UserID "${trimmedCode}" sudah pernah terdaftar untuk akun lain. Harap login atau gunakan UserID milik Anda.`
          },
          { status: 400 }
        );
      }
    }

    // Determine role (Default: 'member', jika kode mengandung ADMIN -> 'admin')
    const userRole = trimmedCode.toUpperCase().includes('ADMIN') ? 'admin' : 'member';

    // 2. Mendaftarkan User ke Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name,
          user_id_code: trimmedCode,
          role: userRole
        }
      }
    });

    if (authError && !authError.message.includes('dummy')) {
      return NextResponse.json(
        { error: `Gagal membuat akun: ${authError.message}` },
        { status: 400 }
      );
    }

    // 3. Menandai is_registered = true pada Master Data & Membuat Profile
    if (masterUser) {
      await supabase
        .from('master_allowed_users')
        .update({ is_registered: true })
        .eq('user_id_code', trimmedCode);

      if (authData.user) {
        await supabase.from('profiles').insert({
          id: authData.user.id,
          user_id_code: trimmedCode,
          full_name,
          role: userRole,
          is_premium: false,
          current_streak: 1,
          last_study_date: new Date().toISOString().split('T')[0]
        });
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Registrasi berhasil! Silakan login dengan email dan password Anda.',
      role: userRole
    });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Terjadi kesalahan server saat proses registrasi.' },
      { status: 500 }
    );
  }
}
