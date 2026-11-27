# Mirsadikov Sherzod — Портфолио, ИИ-автоматизация и платформа продуктов

Минималистичный личный сайт-портфолио и платформа для приёма заявок на услуги, предзаписи на курсы и будущих продаж цифровых продуктов по направлениям: **промпт-инжиниринг, ИИ-агенты, Telegram-боты, автоматизация бизнес-процессов и генеративное рекламное медиа**.

---

## Стек технологий

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Lucide Icons
- **Backend:** Next.js Route Handlers (`src/app/api/...`), серверная валидация через `zod`
- **Хранилище:** изолированный репозиторий поверх JSON (`data/cases.json`, `data/offerings.json`, `data/leads.json`) с готовой схемой `prisma/schema.prisma` для лёгкой миграции на PostgreSQL.

---

## Локальный запуск

1. **Установите зависимости:**
   ```bash
   npm install
   ```

2. **Настройте переменные окружения:**
   Скопируйте `.env.example` в `.env.local` (для локальной разработки уже подготовлен пример):
   ```bash
   cp .env.example .env.local
   ```
   Задайте надёжный `ADMIN_API_TOKEN` в `.env.local`.

3. **Запустите сервер разработки:**
   ```bash
   npm run dev
   ```
   Откройте [http://localhost:3000](http://localhost:3000) в браузере.

4. **Проверка типов и production-сборка:**
   ```bash
   npm run typecheck
   npm run build
   npm run start
   ```

---

## API-эндпоинты

| Метод | Путь | Описание | Авторизация |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Проверка состояния сервиса и хранилища | Публичный |
| `GET` | `/api/cases` | Список кейсов (фильтр `?category=` или `?tag=`) | Публичный |
| `GET` | `/api/cases/[slug]` | Детали конкретного кейса | Публичный |
| `POST` | `/api/cases` | Создание нового кейса | `Bearer ADMIN_API_TOKEN` |
| `PATCH` / `DELETE` | `/api/cases/[slug]` | Обновление / удаление кейса | `Bearer ADMIN_API_TOKEN` |
| `GET` | `/api/offerings` | Каталог услуг и витрина курсов/продуктов | Публичный |
| `POST` | `/api/leads` | Отправка заявки, брифа или предзаписи (валидация + сохранение) | Публичный |
| `GET` | `/api/leads` | Список входящих заявок | `Bearer ADMIN_API_TOKEN` |
| `PATCH` | `/api/leads/[id]` | Смена статуса заявки (`new`, `in_progress`, `completed`, `archived`) | `Bearer ADMIN_API_TOKEN` |

---

## Просмотр заявок и управление кейсами (`/admin`)

1. Перейдите на [http://localhost:3000/admin](http://localhost:3000/admin).
2. Введите значение `ADMIN_API_TOKEN` из вашего `.env.local`.
3. В админ-панели доступны:
   - просмотр входящих заявок и предзаписей;
   - смена статуса обработки каждой заявки;
   - добавление и публикация новых кейсов в портфолио.

---

## Подготовка к монетизации и переходу на PostgreSQL

- В `src/types/index.ts` заложены модели `OrderIntent` и `UserAccess` для подключения оплаты и выдачи доступа к курсам/продуктам.
- В `prisma/schema.prisma` описана готовая реляционная схема для PostgreSQL. Чтобы перейти на БД, укажите `DATABASE_URL` в `.env`, установите `prisma` и замените реализацию методов в `src/lib/storage.ts` на вызовы Prisma Client без изменения UI и контрактов API.

---

## Деплой

- **Vercel:** подключите репозиторий, добавьте `ADMIN_API_TOKEN` и `NEXT_PUBLIC_SITE_URL` в Environment Variables. Для production-хранения заявок подключите PostgreSQL (`prisma/schema.prisma`) или постоянный том.
- **VPS / Docker:** выполните `npm run build` и запустите `npm run start` за Nginx / Caddy с сохранением директории `data/`.
