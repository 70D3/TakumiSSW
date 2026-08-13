import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

// Mock in-memory storage for local dev when Supabase DB is disconnected
let mockMasterUsers = [
  {
    id: '1',
    user_id_code: 'TG2-2026-001',
    full_name: 'Budi Santoso',
    note: 'Peserta Batch 1 (Magang 3-gou)',
    is_registered: true,
    created_at: new Date().toISOString()
  },
  {
    id: '2',
    user_id_code: 'TG2-2026-002',
    full_name: 'Siti Rahma',
    note: 'Peserta Batch 1 (Ex-TG1)',
    is_registered: false,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    user_id_code: 'TG2-ADMIN-01',
    full_name: 'Admin Utama',
    note: 'Administrator LMS',
    is_registered: true,
    created_at: new Date().toISOString()
  }
];

export async function GET() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('master_allowed_users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return NextResponse.json({ users: mockMasterUsers });
    }

    return NextResponse.json({ users: data });
  } catch (err) {
    return NextResponse.json({ users: mockMasterUsers });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action, user_id_code, full_name, note, batch_text } = body;

    const supabase = await createClient();

    // 1. Single Add
    if (action === 'single') {
      if (!user_id_code || !full_name) {
        return NextResponse.json(
          { error: 'UserID dan Nama Lengkap wajib diisi.' },
          { status: 400 }
        );
      }

      const trimmedCode = user_id_code.trim();

      const { data, error } = await supabase
        .from('master_allowed_users')
        .insert({
          user_id_code: trimmedCode,
          full_name,
          note: note || '',
          is_registered: false
        })
        .select()
        .single();

      if (error && !error.message.includes('dummy')) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }

      // Mock update for local testing
      const newRecord = {
        id: String(Date.now()),
        user_id_code: trimmedCode,
        full_name,
        note: note || '',
        is_registered: false,
        created_at: new Date().toISOString()
      };
      mockMasterUsers.unshift(newRecord);

      return NextResponse.json({
        success: true,
        message: `UserID "${trimmedCode}" berhasil ditambahkan ke Master Data.`,
        user: data || newRecord
      });
    }

    // 2. Batch Import
    if (action === 'batch') {
      if (!batch_text) {
        return NextResponse.json({ error: 'Teks CSV/Batch kosong.' }, { status: 400 });
      }

      const lines = batch_text.split('\n');
      const recordsToInsert: any[] = [];

      for (const line of lines) {
        const parts = line.split(',');
        if (parts.length >= 2) {
          const code = parts[0].trim();
          const name = parts[1].trim();
          const extraNote = parts[2] ? parts[2].trim() : 'Batch Import';

          if (code && name) {
            recordsToInsert.push({
              user_id_code: code,
              full_name: name,
              note: extraNote,
              is_registered: false
            });
          }
        }
      }

      if (recordsToInsert.length === 0) {
        return NextResponse.json(
          { error: 'Tidak ada baris valid ditemukan. Gunakan format: UserID, Nama Lengkap' },
          { status: 400 }
        );
      }

      await supabase.from('master_allowed_users').upsert(recordsToInsert, { onConflict: 'user_id_code' });

      // Mock update
      recordsToInsert.forEach((rec) => {
        mockMasterUsers.unshift({
          id: String(Date.now() + Math.random()),
          ...rec,
          created_at: new Date().toISOString()
        });
      });

      return NextResponse.json({
        success: true,
        message: `Berhasil meng-import ${recordsToInsert.length} UserID ke Master Data.`,
        count: recordsToInsert.length
      });
    }

    return NextResponse.json({ error: 'Aksi tidak valid.' }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Gagal memproses data.' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get('code');

    if (!code) {
      return NextResponse.json({ error: 'Kode UserID wajib disertakan.' }, { status: 400 });
    }

    const supabase = await createClient();
    await supabase.from('master_allowed_users').delete().eq('user_id_code', code);

    // Mock update
    mockMasterUsers = mockMasterUsers.filter((u) => u.user_id_code !== code);

    return NextResponse.json({
      success: true,
      message: `UserID "${code}" berhasil dihapus dari Master Data.`
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
