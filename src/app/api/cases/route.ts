import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthorized } from '@/lib/auth';
import { storage } from '@/lib/storage';
import { caseCreateSchema } from '@/lib/validation';
import type { CaseStudy } from '@/types';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category')?.trim();
    const tag = searchParams.get('tag')?.trim();
    const includeDrafts =
      searchParams.get('all') === 'true' && isAdminAuthorized(req);

    let cases = await storage.getCases(!includeDrafts);

    if (category && category !== 'all') {
      cases = cases.filter((c) => c.category === category);
    }

    if (tag && tag !== 'all') {
      const normalized = tag.toLowerCase();
      cases = cases.filter((c) =>
        c.tags.some((t) => t.toLowerCase() === normalized)
      );
    }

    return NextResponse.json({ cases, total: cases.length }, { status: 200 });
  } catch (error) {
    console.error('GET /api/cases error:', error);
    return NextResponse.json(
      { error: 'Не удалось загрузить кейсы' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json(
      { error: 'Требуется авторизация администратора' },
      { status: 401 }
    );
  }

  try {
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: 'Некорректный JSON в теле запроса' },
        { status: 400 }
      );
    }

    const parsed = caseCreateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Ошибка валидации данных кейса',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const newCase: CaseStudy = {
      id: `case-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ...parsed.data,
      createdAt: new Date().toISOString(),
    };

    const created = await storage.createCase(newCase);
    return NextResponse.json({ case: created }, { status: 201 });
  } catch (error) {
    if (error instanceof Error && error.message === 'CASE_SLUG_EXISTS') {
      return NextResponse.json(
        { error: 'Кейс с таким slug уже существует' },
        { status: 409 }
      );
    }
    console.error('POST /api/cases error:', error);
    return NextResponse.json(
      { error: 'Не удалось создать кейс' },
      { status: 500 }
    );
  }
}
