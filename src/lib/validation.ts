import { z } from 'zod';

export const leadCreateSchema = z.object({
  format: z.enum(['service', 'product', 'partnership'], {
    errorMap: () => ({ message: 'Выберите формат обращения' }),
  }),
  targetOfferingId: z.string().max(120).optional(),
  targetOfferingTitle: z.string().max(200).optional(),
  name: z
    .string()
    .trim()
    .min(2, 'Укажите имя (минимум 2 символа)')
    .max(100, 'Имя слишком длинное'),
  contact: z
    .string()
    .trim()
    .min(3, 'Укажите Telegram, Email или телефон для связи')
    .max(150, 'Контакт слишком длинный'),
  company: z.string().trim().max(120).optional().or(z.literal('')),
  message: z
    .string()
    .trim()
    .min(10, 'Опишите задачу или запрос (минимум 10 символов)')
    .max(2000, 'Сообщение не должно превышать 2000 символов'),
});

export const leadStatusSchema = z.object({
  status: z.enum(['new', 'in_progress', 'completed', 'archived']),
});

export const caseCreateSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3)
    .max(100)
    .regex(/^[a-z0-9-]+$/, 'Slug может содержать только латиницу, цифры и дефис'),
  title: z.string().trim().min(5).max(200),
  category: z.enum(['ai-agents', 'telegram-bots', 'automation', 'ad-media']),
  categoryLabel: z.string().trim().min(2).max(60),
  tags: z
    .array(
      z.enum([
        'AI Agents',
        'Telegram Bots',
        'Automation',
        'Ad Media',
        'Prompt Engineering',
      ])
    )
    .min(1),
  task: z.string().trim().min(10).max(1000),
  solution: z.string().trim().min(10).max(1500),
  promptApproach: z.string().trim().min(5).max(1500),
  tools: z.array(z.string().trim().min(1)).min(1),
  result: z.string().trim().min(5).max(1000),
  metrics: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(60),
        value: z.string().trim().min(1).max(30),
      })
    )
    .default([]),
  published: z.boolean().default(true),
});

export const caseUpdateSchema = caseCreateSchema.partial();

export const assistantQuerySchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, 'Введите вопрос')
    .max(1000, 'Вопрос слишком длинный (максимум 1000 символов)'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(1500),
      })
    )
    .max(12)
    .optional()
    .default([]),
});
