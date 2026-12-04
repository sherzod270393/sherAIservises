import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthorized } from '@/lib/auth';
import { storage } from '@/lib/storage';
import { leadCreateSchema } from '@/lib/validation';
import type { LeadSubmission } from '@/types';

export async function GET(req: NextRequest) {
  if (!isAdminAuthorized(req)) {
    return NextResponse.json(
      { error: 'Доступ запрещён: передайте корректный ADMIN_API_TOKEN' },
      { status: 401 }
    );
  }

  try {
    const leads = await storage.getLeads();
    return NextResponse.json({ leads, total: leads.length }, { status: 200 });
  } catch (error) {
    console.error('GET /api/leads error:', error);
    return NextResponse.json(
      { error: 'Не удалось загрузить заявки' },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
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

    const parsed = leadCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Проверьте корректность заполнения полей формы',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const newLead: LeadSubmission = {
      id: `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      format: parsed.data.format,
      targetOfferingId: parsed.data.targetOfferingId || undefined,
      targetOfferingTitle: parsed.data.targetOfferingTitle || undefined,
      name: parsed.data.name,
      contact: parsed.data.contact,
      company: parsed.data.company || undefined,
      message: parsed.data.message,
      consent: parsed.data.consent,
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    const saved = await storage.createLead(newLead);

    return NextResponse.json(
      {
        message: 'Заявка успешно принята',
        lead: {
          id: saved.id,
          format: saved.format,
          createdAt: saved.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST /api/leads error:', error);
    return NextResponse.json(
      { error: 'Внутренняя ошибка сервера при сохранении заявки' },
      { status: 500 }
    );
  }
}
