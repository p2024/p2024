import { NextRequest, NextResponse } from 'next/server';
import { generateLegalDocument } from '@/lib/legalAi';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const document = await generateLegalDocument(body.docType, body.input || {});
    return NextResponse.json({ document });
  } catch {
    return NextResponse.json({ document: 'Unable to generate document at this time.' }, { status: 500 });
  }
}
