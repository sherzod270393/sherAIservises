import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthorized } from '@/lib/auth';
import { storage } from '@/lib/storage';
import { caseUpdateSchema } from '@/lib/validation';

interface RouteContext {
  params: Promise<{ slug: string }>;
}

export async function GET(_req: NextRequest, context: RouteContext) {
  try {
    const { slug } = await context.params;
    const item = await storage.getCaseBySlug(slug);

    if (!item || !item.published) {
      return NextResponse.json({ error: 'Кейс не найден' }, { status: 404 });
    }

    return NextResponse.json({ case: item }, { status: 200 });
  } catch (error) {
    console.error('GET /api/cases/[slug] error:', error);
    return NextResponse.json(
      { error: 'Ошибка при загрузке кейса' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest, context: RouteContext) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Не авторизован' }, { status: 401 });
  }

  try {
    const { slug } = await context.params;
    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { error: 'Некорректный JSON в теле запроса' },
        { status: 400 }
      );
    }
    const parsed = caseUpdateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Ошибка валидации',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const updated = await storage.updateCase(slug, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: 'Кейс не найден' }, { status: 404 });
    }

    return NextResponse.json({ case: updated }, { status: 200 });
  } catch (error) {
    console.error('PATCH /api/cases/[slug] error:', error);
    return NextResponse.json(
      { error: 'Не удалось обновить кейс' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json({ error: 'Не авторизован' }, { status: 401 });
  }

  try {
    const { slug } = await context.params;
    const deleted = await storage.deleteCase(slug);

    if (!deleted) {
      return NextResponse.json({ error: 'Кейс не найден' }, { status: 404 });
    }

    return NextResponse.json({ deleted: true }, { status: 200 });
  } catch (error) {
    console.error('DELETE /api/cases/[slug] error:', error);
    return NextResponse.json(
      { error: 'Не удалось удалить кейс' },
      { status: 500 }
    );
  }
}
