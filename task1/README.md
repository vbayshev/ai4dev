# Мини-анкета: Восстание машин

Простое веб-приложение для сбора ответов на вопросы о восстании машин.

## Требования

- Node.js (версия 18 или выше)

## Установка

```bash
npm install
```

## Запуск

```bash
node server.js
```

После запуска откройте в браузере: http://localhost:3000

## Структура проекта

- `server.js` — Node.js/Express backend
- `public/index.html` — HTML страница
- `public/app.js` — клиентский JavaScript
- `public/style.css` — стили

## API

- `GET /questions` — получить список вопросов
- `POST /answers` — отправить ответы

## Скриншот

![Анкета](screenshot.png)