# kamelchuk.org

Офіційний сайт народного депутата України Юрія Камельчука. Astro + Cloudflare Pages, українська (`/`) та англійська (`/en/`) версії.

Стиль сайту (кольори, шрифти, компоненти): [DESIGN.md](DESIGN.md). Його читають і люди, і ІІ-агенти перед зміною вигляду.

Бриф сайту: Google Doc «01 Бриф — kamelchuk.org» (папка «Брифи сайтів екосистеми» на Drive).

## Розробка

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # статичний сайт у dist/
```

## Структура

- `src/data/site.ts` — контакти, телефони приймалень, організації, теми, соцмережі, фото.
- `src/i18n.ts` — адреси сторінок і переклади інтерфейсу.
- `src/content/news|blog/{uk,en}/*.md` — публікації. Українська та англійська версії однієї публікації мають однаковий `key`.
- `src/data/media-kit.json` — підписи й біографії для медіа; після зміни запустити `scripts/build-media-kit.py`, він оновить файли в `public/files/media/`. Фото, відео й контакт для медіа: `src/data/media-kit.ts`.
- `src/data/menu.ts` — випадні списки головного меню.
- `src/data/agenda/*.json` — «Порядок денний ВР», файл на день засідання, див. [docs/agenda.md](docs/agenda.md).
- `src/views/*.astro` — сторінки (одна view на обидві мови), `src/pages/` — маршрути.
- `worker/index.ts` — Worker: статика + API звернень (Durable Object для номерів і статусів).
- `worker/journal/`, `src/journal/`, `src/pages/journal/` — журнал приймальні (CRM) на /journal, див. [docs/journal.md](docs/journal.md).

## Звернення

`POST /api/appeal` приймає форму, створює справу в журналі приймальні з номером `КЗ-РРРР-NNNN` (його й отримує громадянин; технічний номер `S{n}-{місяць}-{рік}` лишається запасним) і розсилає:

| Канал | Налаштування (змінні середовища Cloudflare Pages) |
|---|---|
| Telegram-бот (Юрій, Юлія Бондар) | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_IDS` (через кому) |
| Google Таблиця | `SHEETS_WEBHOOK_URL` (Apps Script, що дописує рядок) |
| Email у приймальню + автовідповідь | `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO` |

`GET /api/status?n=КЗ-2026-0001` (або старий `S1-11-2026`) повертає лише статус (з журналу приймальні): `received` (прийнято), `in_progress` (в роботі), `answered` (надано відповідь).
`POST /api/admin/status` з `Authorization: Bearer $ADMIN_TOKEN` і `{number, status}` змінює статус.

Хостинг: Cloudflare, команда збірки `npm run build`, папка `dist`, Node 22 (`.nvmrc`). `wrangler.jsonc` описує статичний сайт; деплой: `npx wrangler deploy`.

Форма звернень: секрети `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_IDS` (через кому), `ADMIN_TOKEN`, опційно `SHEETS_WEBHOOK_URL` задаються в Cloudflare → Worker → Settings → Variables and Secrets.

## Що ще потрібно

- Робочі телефони приймалень (Валерій Давидюк — округ №124, Юлія Бондар — Київ) у `src/data/site.ts`.
- Професійне портретне фото і фото для ЗМІ (зараз фото підтягуються зі старого сайту на Weblium).
- Теза банера, адреса приймальні округу, джерела даних для «Звітів депутата».
- Посилання на email-розсилку; підключення форми підписки.
- Скринька zvernennia@kamelchuk.org (після перенесення домену в Cloudflare).
