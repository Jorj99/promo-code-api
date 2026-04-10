# Promo API

REST API для системы промокодов.

## Стек

- Node.js / TypeScript
- NestJS
- TypeORM
- PostgreSQL
- Swagger

## Запуск через Docker (рекомендуется)

```bash
git clone <url>
cd promo-api
docker compose up --build
```

Одна команда поднимает PostgreSQL, создаёт базу `promo` и запускает API.

- API: `http://localhost:4000`
- Swagger: `http://localhost:4000/api/docs`

Остановить:

```bash
docker compose down
```

Остановить и удалить данные БД:

```bash
docker compose down -v
```

## Локальный запуск (без Docker)

1. Установить зависимости:

```bash
npm install
```

2. Создать базу данных (нужен установленный PostgreSQL):

```bash
sudo -u postgres psql -c "CREATE DATABASE promo;"
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"
```

3. Создать файл `.env` на основе `.env.example`:

```bash
cp .env.example .env
```

4. Запустить:

```bash
npm run start:dev
```

- API: `http://localhost:4000`
- Swagger: `http://localhost:4000/api/docs`
