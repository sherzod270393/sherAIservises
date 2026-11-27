import { NextResponse } from 'next/server';
import { storage } from '@/lib/storage';

export async function GET() {
  try {
    const offerings = await storage.getOfferings();
    return NextResponse.json(offerings, { status: 200 });
  } catch (error) {
    console.error('GET /api/offerings error:', error);
    return NextResponse.json(
      { error: 'Не удалось загрузить каталог услуг и продуктов' },
      { status: 500 }
    );
  }
}
