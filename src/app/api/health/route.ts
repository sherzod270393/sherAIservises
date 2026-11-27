import { NextResponse } from 'next/server';
import { storage } from '@/lib/storage';

export async function GET() {
  try {
    const status = await storage.healthCheck();
    return NextResponse.json(
      {
        status: 'ok',
        service: 'mirsadikov-sherzod-platform',
        storage: status.ok ? 'ready' : 'error',
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Healthcheck error:', error);
    return NextResponse.json(
      { status: 'error', message: 'Storage unavailable' },
      { status: 500 }
    );
  }
}
