# 47. GitHub, Pull Request и Actions

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/github-workflow)

## Цель урока

Перенесем запуск четырех независимых проверок из локального терминала в GitHub Actions. В Pull Request станет видно, какой тест и какой шаг завершился ошибкой.

## Что подготовить

Возьмите свой Fork учебной репы и проверьте адрес origin. Локально пройдите форму, аккордеон, REST и SELECT. Общие файлы этих уроков уже должны быть в Git.

В настройках Actions своего Fork добавьте переменную BASE_URL и секреты QA_EMAIL, QA_PASSWORD, TRAINING_API_TOKEN для учебного аккаунта.

## Какие файлы понадобятся

В репе один образец YAML. Скопируйте его в .github/workflows/playwright.yml своего Fork: именно этот путь читает GitHub. Код тестов остается в папках соответствующих уроков.

В разборе 1 файл.

1. [examples/github/playwright.yml](../examples/github/playwright.yml) - Образец GitHub Actions. Устанавливает зависимости и запускает те же четыре спеки на чистой машине.

## Сначала разберем слова

Git хранит изменения проекта. Ветка объединяет коммиты одной работы. Pull Request позволяет обсудить изменения и увидеть запуск тестов перед объединением.

- **Git**: хранит историю версий локально; GitHub размещает репозиторий и показывает совместную работу.
- **Ветка**: изолирует изменение. Коммит фиксирует законченную правку с понятным сообщением.
- **Pull Request**: предлагает изменения к основной ветке и собирает проверку кода и результаты запусков.
- **GitHub Actions**: выполняет заданные команды после push или открытия Pull Request.

## Файл 1 из 1. examples/github/playwright.yml

Образец GitHub Actions. Устанавливает зависимости и запускает те же четыре спеки на чистой машине.

[Открыть готовый файл](../examples/github/playwright.yml)

```yaml
name: playwright-tests
# Так запуск будет называться на вкладке Actions.
"on": [push, pull_request]
# Проверяем отправленную ветку и собственный Pull Request.
jobs:
# Ниже описана одна группа действий.
  tests:
  # Даем группе короткое имя tests.
    runs-on: ubuntu-latest
    # GitHub выдаст чистую машину с Ubuntu.
    steps:
    # Следующие команды выполнятся по порядку.
      - uses: actions/checkout@v6
      # Забираем файлы текущей ветки.
      - uses: actions/setup-node@v6
      # Подготавливаем Node.js.
        with:
        # Передаем версию в setup-node.
          node-version: 22
          # Используем Node.js 22 для учебного проекта.
      - run: npm ci
      # Устанавливаем зависимости точно по package-lock.json.
      - run: npx playwright install --with-deps chromium
      # Устанавливаем Chromium и системные библиотеки.
      - run: npx playwright test tests/practice-form/practice-form.spec.js tests/accordion/accordion.spec.js tests/api/customers.spec.js tests/database/customers-sql.spec.js --project=chromium
      # Запускаем форму, аккордеон, REST API и SELECT. Каждая спека передает управление своему флоу.
        env:
        # Передаем адрес и доступы только этой команде.
          BASE_URL: ${{ vars.BASE_URL }}
          # Берем адрес сайта из переменной репозитория.
          QA_EMAIL: ${{ secrets.QA_EMAIL }}
          # Берем почту учебного аккаунта из секрета.
          QA_PASSWORD: ${{ secrets.QA_PASSWORD }}
          # Берем пароль из секрета.
          TRAINING_API_TOKEN: ${{ secrets.TRAINING_API_TOKEN }}
          # Берем личный API-токен из секрета.
```

## Как читать джобу

on задает события push и pull_request. Шаги скачивают проект, выбирают Node.js, устанавливают пакеты и Chromium. Последний шаг запускает четыре спеки с переменными из GitHub.

## Как запустить и что увидеть

Выполните команды из блока ниже в своем Fork. После пуша откройте Pull Request, затем вкладку Checks с джобой Playwright. В логе команды тестов при рабочем доступе ожидаются четыре результата.

```text
4 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw. Копируйте строку целиком, без текста пояснения.

**Обратите внимание.** Сначала сделайте Fork готовой репы в своем GitHub. Команда с read дождется, пока вы вставите HTTPS-адрес своего Fork. Только после этого меняйте origin и отправляйте ветку.

**Проверить текущий репозиторий**

```bash
git status
```

**Привязать свой Fork вместо исходного origin**

```bash
read -r GITHUB_REPO_URL && git remote set-url origin "$GITHUB_REPO_URL"
```

**Проверить адрес своего Fork**

```bash
git remote -v
```

**Один раз: введите имя автора коммита**

```bash
read -r GIT_AUTHOR_NAME && git config user.name "$GIT_AUTHOR_NAME"
```

**Один раз: введите почту автора коммита**

```bash
read -r GIT_AUTHOR_EMAIL && git config user.email "$GIT_AUTHOR_EMAIL"
```

**Создать ветку урока**

```bash
git switch -c ci/playwright
```

**Создать папку Actions**

```bash
mkdir -p .github/workflows
```

**Скопировать готовый YAML**

```bash
cp examples/github/playwright.yml .github/workflows/playwright.yml
```

**Добавить файл в коммит**

```bash
git add .github/workflows/playwright.yml
```

**Проверить состав коммита**

```bash
git diff --cached --stat
```

**Сохранить изменение**

```bash
git commit -m "добавлен запуск Playwright в Actions"
```

**Отправить ветку в свой Fork**

```bash
git push -u origin ci/playwright
```

## Что поменять для проверки понимания

Сначала проверьте изменения команды локально.

- Временно уберите спеку аккордеона из команды тестов. На исправном тренажере останутся форма, API и SQL, итог - 3 passed.
- Верните все четыре пути и повторите запуск. Итог - 4 passed. Сравните названия тестов в логе с названиями в спеках.

## Домашнее задание

Опубликуйте учебный проект без секретов.

- Проверьте .gitignore
- Создайте ветку и коммит
- Откройте Pull Request
- Добавьте workflow GitHub Actions
- Разберите успешный или упавший запуск
