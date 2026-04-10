# Promo API

REST API для управления промокодами и их активациями.

## Стек

| Технология | Назначение |
|---|---|
| **NestJS** | Фреймворк |
| **TypeScript** | Язык |
| **TypeORM** | ORM |
| **PostgreSQL** | База данных |
| **Swagger** | Документация API |
| **Docker** | Контейнеризация |

## Быстрый старт (Docker)

```bash
git clone <url>
cd promo-api
docker compose up --build
```

Готово — PostgreSQL + API поднимаются одной командой.

| Ресурс | URL |
|---|---|
| API | http://localhost:4000 |
| Swagger | http://localhost:4000/api/docs |

### Управление

```bash
docker compose down        # остановить
docker compose down -v     # остановить + удалить данные БД
docker compose up -d       # запустить в фоне
docker compose logs -f api # логи API
```

## Локальный запуск (без Docker)

**Требования:** Node.js 20+, PostgreSQL 16+

1. Установить зависимости:

```bash
npm install
```

2. Создать базу данных:

```bash
sudo -u postgres psql -c "CREATE DATABASE promo;"
sudo -u postgres psql -c "ALTER USER postgres PASSWORD 'postgres';"
```

3. Настроить переменные окружения:

```bash
cp .env.example .env
```

4. Запустить в режиме разработки:

```bash
npm run start:dev
```

## Скрипты

| Команда | Описание |
|---|---|
| `npm run start:dev` | Запуск с hot-reload |
| `npm run build` | Сборка в `dist/` |
| `npm run start:prod` | Запуск production-сборки |
| `npm run lint` | ESLint + автофикс |
| `npm run lint:check` | ESLint без автофикса (CI) |
| `npm run format` | Prettier — форматирование |
| `npm run format:check` | Prettier — проверка (CI) |
| `npm test` | Юнит-тесты |
| `npm run test:cov` | Тесты с покрытием |

## Переменные окружения

| Переменная | По умолчанию | Описание |
|---|---|---|
| `PORT` | `4000` | Порт API |
| `DB_HOST` | `localhost` | Хост PostgreSQL |
| `DB_PORT` | `5432` | Порт PostgreSQL |
| `DB_USERNAME` | `postgres` | Пользователь БД |
| `DB_PASSWORD` | `postgres` | Пароль БД |
| `DB_NAME` | `promo` | Имя базы данных |

## Структура проекта

```
src/
├── activations/        # Модуль активаций промокодов
├── promo-codes/        # Модуль промокодов
├── common/             # Фильтры, base entity, ошибки
├── config/             # Валидация env
├── database/           # Подключение TypeORM
├── app.module.ts       # Корневой модуль
└── main.ts             # Точка входа
```
