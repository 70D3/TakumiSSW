import { NextResponse } from 'next/server';
import { INITIAL_MODULES } from '@/lib/data/modules-data';

export async function GET() {
  return NextResponse.json({ modules: INITIAL_MODULES });
}
