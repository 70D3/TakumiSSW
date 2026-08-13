import { NextResponse } from 'next/server';
import { INITIAL_CBT_EXAM } from '@/lib/data/cbt-data';

export async function GET() {
  return NextResponse.json({
    exams: [INITIAL_CBT_EXAM]
  });
}
