import { NextRequest, NextResponse } from 'next/server';
import { storage } from '@/lib/storage';
import { assistantQuerySchema } from '@/lib/validation';
import { generateAssistantReply } from '@/lib/assistant';

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: 'Некорректный формат запроса' },
      { status: 400 }
    );
  }

  const parsed = assistantQuerySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: 'Пожалуйста, введите корректный вопрос',
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    const [cases, offerings] = await Promise.all([
      storage.getCases(true),
      storage.getOfferings(),
    ]);

    const result = await generateAssistantReply({
      message: parsed.data.message,
      locale: parsed.data.locale,
      history: parsed.data.history,
      services: offerings.services,
      products: offerings.products,
      cases,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error('POST /api/assistant error:', err);
    return NextResponse.json(
      { error: 'Не удалось сформировать ответ. Попробуйте ещё раз.' },
      { status: 500 }
    );
  }
}
