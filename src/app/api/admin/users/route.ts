import { NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';

let mockUsers = [
  {
    id: 'user-1',
    user_id_code: 'TG2-2026-001',
    full_name: 'Budi Santoso',
    email: 'budi@takumissw.id',
    role: 'member',
    current_streak: 5,
    created_at: new Date().toISOString()
  },
  {
    id: 'user-2',
    user_id_code: 'TG2-2026-002',
    full_name: 'Siti Rahma',
    email: 'siti@takumissw.id',
    role: 'member',
    current_streak: 3,
    created_at: new Date().toISOString()
  },
  {
    id: 'user-3',
    user_id_code: 'TG2-ADMIN-01',
    full_name: 'Admin Utama',
    email: 'admin@takumissw.id',
    role: 'admin',
    current_streak: 12,
    created_at: new Date().toISOString()
  }
];

export async function GET() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return NextResponse.json({ users: mockUsers });
    }

    return NextResponse.json({ users: data });
  } catch (err) {
    return NextResponse.json({ users: mockUsers });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { user_id_code, new_role } = body;

    if (!user_id_code || !new_role) {
      return NextResponse.json(
        { error: 'user_id_code dan new_role (member|admin) wajib diisi.' },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    await supabase
      .from('profiles')
      .update({ role: new_role })
      .eq('user_id_code', user_id_code);

    // Mock update for local dev
    mockUsers = mockUsers.map((u) =>
      u.user_id_code === user_id_code ? { ...u, role: new_role } : u
    );

    return NextResponse.json({
      success: true,
      message: `Role pengguna "${user_id_code}" berhasil diubah menjadi "${new_role}".`
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || 'Gagal mengubah role pengguna.' },
      { status: 500 }
    );
  }
}
