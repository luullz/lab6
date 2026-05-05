# Lab 6 - CI/CD Pipeline with GitHub Actions

## Описание проекта

Проект для лабораторной работы №6 по настройке CI/CD с использованием GitHub Actions.

## Структура проекта

```
├── .github/workflows/ci.yml  # CI/CD пайплайн
├── __tests__/                # Unit тесты (Jest)
│   └── server.test.js
├── features/                 # BDD тесты (Cucumber)
│   └── api.feature
├── steps/                    # Step definitions для Cucumber
│   └── api.steps.js
├── e2e/                      # UI тесты (Playwright)
│   └── ui.spec.js
├── public/                   # Статические файлы
├── server.js                 # Express сервер
├── package.json              # Зависимости и скрипты
├── jest.config.js            # Конфигурация Jest
├── playwright.config.js      # Конфигурация Playwright
└── cucumber.js               # Конфигурация Cucumber
```

## Скрипты

```bash
# Запуск сервера
npm start

# Все тесты
npm run test:all

# Unit тесты (Jest)
npm run test:unit

# API тесты (Cucumber)
npm run test:api

# UI тесты (Playwright)
npm run test:ui
```

## Настройка CI/CD

### 1. Создание GitHub репозитория

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USER/repo.git
git push -u origin main
```

### 2. Настройка GitHub Actions

Файл `.github/workflows/ci.yml` уже настроен и включает:

- ✅ Параллельные job для unit, API, UI тестов
- ✅ Матрица Node.js версий (18.x, 20.x, 22.x)
- ✅ Матрица ОС (ubuntu-latest, windows-latest, macos-latest)
- ✅ Кэширование npm зависимостей
- ✅ Генерация Allure отчетов
- ✅ Публикация на GitHub Pages
- ✅ Уведомления в Telegram

### 3. Настройка Telegram уведомлений (опционально)

1. Создайте бота через @BotFather в Telegram
2. Получите API токен бота
3. Получите ID чата (используйте @userinfobot)
4. В репозитории GitHub: Settings → Secrets and variables → Actions
5. Добавьте секреты:
   - `TELEGRAM_BOT_TOKEN` - токен бота
   - `TELEGRAM_CHAT_ID` - ID чата

### 4. Проверка CI

После пуша в репозиторий:
1. Откройте вкладку "Actions" в GitHub
2. Наблюдайте за выполнением пайплайна
3. Скачайте артефакты с результатами тестов
4. Проверьте Allure отчет на GitHub Pages

## Требования

- Node.js 18+
- npm 9+
- Playwright browsers (устанавливаются автоматически)

## Локальная разработка

```bash
# Установка зависимостей
npm install

# Установка Playwright браузеров
npx playwright install

# Запуск всех тестов
npm run test:all

# Запуск с отчетами
npm run test:unit
npm run test:api
npm run test:ui
```