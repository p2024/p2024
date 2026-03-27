import { NextRequest, NextResponse } from 'next/server';
import { askLegalAssistant } from '@/lib/legalAi';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const answer = await askLegalAssistant(body.message || '');
    return NextResponse.json({ answer });
  } catch {
    return NextResponse.json({ answer: 'Unable to answer right now.' }, { status: 500 });
  }
}
