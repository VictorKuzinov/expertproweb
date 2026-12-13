# ExpertProWeb

Учебная демонстрационная версия корпоративного сайта инженерно-консалтингового центра «ЭкспертПро» (ООО «ЭкспертПро»), подготовленная в рамках курса по вайб-кодингу Зерокодера.

Демонстрация: https://victorkuzinov.github.io/expertproweb/

> Это учебный проект, а не официальный сайт компании. Действующий сайт — [expertpro96.ru](https://expertpro96.ru/).

## Стек

- React 19, TypeScript
- Vite 8
- Tailwind CSS 4
- GitHub Pages + GitHub Actions

## Локальный запуск

```bash
npm ci
npm run dev
```

Производственная сборка:

```bash
npm run build
npm run preview
```

## Публикация

Публикация выполняется автоматически при push в ветку `main` через GitHub Actions (`.github/workflows/deploy.yml`). Base path для GitHub Pages задаётся переменной `VITE_BASE` в workflow.
