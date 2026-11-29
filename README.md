# Travel Planner SPA

Односторінковий додаток (SPA) для пошуку напрямків, перегляду актуальної погоди та формування маршруту подорожі.

## Технологічний стек

- **React 19** + **TypeScript** + **Vite**
- **React Router** — маршрутизація між сторінками каталогу, деталей, збережених напрямків і маршруту
- **TanStack Query** — кешування, запити до репозиторію/Open-Meteo та мутації з обробкою станів (`pending`, `error`, `empty`)
- **Zustand** (з `persist`) — збереження обраних напрямків, зупинок маршруту та параметрів поїздки у `localStorage`
- **React Hook Form** + **Zod** — валідація форми параметрів маршруту
- **SCSS (BEM)** — модульні змінні та глобальні стилі інтерфейсу

## Структура проєкту

```text
src/
├── app/
│   ├── providers/
│   └── router/
├── features/
│   ├── destinations/
│   │   ├── api/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── types/
│   └── trip-plan/
│       ├── components/
│       ├── schemas/
│       └── store/
└── shared/
    ├── api/
    ├── styles/
    └── ui/
```

## Запуск і перевірка

```bash
npm install
npm run dev
npx tsc --noEmit
npm run lint
npm run build
```
