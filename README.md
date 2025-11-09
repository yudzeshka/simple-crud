# Simple CRUD API

Простое CRUD-приложение на Node.js + TypeScript с хранением пользователей в памяти.

## Требования

- Node.js >= 24.10.0
- npm >= 10

## Установка

```bash
npm install
```

## Переменные окружения

Создайте файл `.env` в корне проекта и задайте порт и режим:

```
PORT=5000
NODE_ENV=development
```

## Запуск

- `npm run start:dev` — режим разработки (ts-node-dev, hot reload)
- `npm run start:prod` — production (ts-node, без перезапуска)

## Тестирование

```bash
npm test
```

## API

### Базовый URL

```
http://localhost:<PORT>/api/users
```

### Структура пользователя

```json
{
  "id": "uuid",
  "username": "string",
  "age": 30,
  "hobbies": ["string", "..."]
}
```

### Маршруты

- `GET /api/users` — получить всех пользователей
- `GET /api/users/{id}` — получить пользователя по ID
- `POST /api/users` — создать пользователя
  ```json
  {
    "username": "John Doe",
    "age": 30,
    "hobbies": ["reading", "swimming"]
  }
  ```
- `PUT /api/users/{id}` — обновить пользователя (та же структура, что и POST)
- `DELETE /api/users/{id}` — удалить пользователя

### Ошибки

- `400` — неверный UUID или некорректные данные
- `404` — пользователь не найден или неверный путь
- `500` — внутренняя ошибка сервера
