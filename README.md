# STALKER NETWORK

Социально-тактическая сеть для SCOUT.

## Стек

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- MapLibre GL JS + OpenStreetMap
- Supabase (Auth, DB, Storage) — этап 2+
- PWA

## Локальный запуск

```bash
cd stalker-network
cp .env.example .env.local
npm install
npm run dev
```

Откройте http://localhost:3000

## Карта

Основной экран — интерактивная карта. GPS запрашивается с разрешения. Метки сохраняются в localStorage (MVP).

## Дальнейшие этапы

1. Подключение Supabase Auth и синхронизация данных
2. Отряды, сообщения, голосовая связь (WebRTC + signaling server)
3. SOS с реальными уведомлениями
4. Оффлайн-карты (отдельная лицензированная загрузка)
5. Админ-панель с серверной проверкой прав

## Важно

- SOS не заменяет вызов местных экстренных служб.
- Голосовая связь и оффлайн-карты требуют дополнительной инфраструктуры.
- Не подставляйте фиктивные API-ключи.
