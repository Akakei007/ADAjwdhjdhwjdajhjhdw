# Контрольная точка №1 — Маршрутизация, Layouts и Templates

Учебный проект на Next.js App Router + TypeScript. Реализованы статические и динамические маршруты, клиентская навигация, вложенные layout/template и раздел «Курсы».

## Запуск в Windows PowerShell

1. Распакуйте архив.
2. Откройте папку проекта в VS Code.
3. Откройте терминал в корне проекта и выполните:

```powershell
npm install
npm run dev
```

4. Откройте http://localhost:3000.

Для production-проверки:

```powershell
npm run build
```

## Реализованные маршруты

- `/` — главная страница.
- `/about` — статическая страница «О нас».
- `/blog` — список постов.
- `/blog/1` — динамическая страница поста.
- `/blog/1/comments/5` — вложенный динамический маршрут комментария.
- `/courses` — список курсов.
- `/courses/nextjs` и `/courses/typescript` — динамические страницы курсов.

## Что демонстрирует проект

- `Link` из `next/link` для переходов без полной перезагрузки.
- `usePathname` для подсветки активного пункта меню.
- `useRouter` для программного перехода.
- `params: Promise<...>` и `await params` для Next.js 15.
- `app/blog/layout.tsx` и `app/blog/template.tsx`.
- `app/courses/layout.tsx` и динамический маршрут `app/courses/[id]/page.tsx`.

В `template.tsx` сообщение о монтировании выводится в консоль сервера терминала, где запущен `npm run dev`.
