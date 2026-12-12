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

## Термины урока

Git хранит изменения проекта. Ветка объединяет коммиты одной работы. Pull Request позволяет обсудить изменения и увидеть запуск тестов перед объединением.

- `Promise` - Объект, который представляет результат асинхронной операции. Например, пока браузер открывает страницу, можно сохранить ее Promise. Когда переход завершится, станет известно, прошел он успешно или с ошибкой.
- `async` - Помечает функцию как асинхронную. Внутри такой функции можно писать await. Вызов функции всегда возвращает Promise, даже если внутри она возвращает обычное значение, например число.
- `await` - Ждет, пока Promise завершится, и только потом продолжает текущую функцию. Если операция прошла успешно, await дает ее результат. Если произошла ошибка, она возникает там, где написан await.
- `const` - Объявляет переменную, которой после создания нельзя присвоить другое значение. Если переменная содержит объект, его отдельные свойства можно менять.
- `function` - Объявляет функцию, то есть несколько строк кода, которые можно выполнить по вызову. В скобках указывают параметры. При вызове в них попадают переданные значения.
- `import и export` - export позволяет взять функцию, класс или значение из этого файла. import подключает экспортированное значение в другом файле, чтобы можно было использовать его по имени.
- `playwright install` - Устанавливает браузеры, с которыми будет работать Playwright. Если передать --with-deps, команда также установит системные библиотеки, нужные браузеру.
- `playwright test` - Запускает тесты из проекта Playwright. Если после команды указать путь к спеке, будут запущены тесты из этого файла.
- `--project` - Выбирает настройки запуска по имени проекта из конфига Playwright. Например, --project=chromium запускает тесты с настройками проекта chromium.

## Файл 1 из 1. examples/github/playwright.yml

Образец GitHub Actions. Устанавливает зависимости и запускает те же четыре спеки на чистой машине.

[Открыть готовый файл](../examples/github/playwright.yml)

```yaml
name: playwright-tests
# Это имя запуска в разделе Actions. Под ним можно найти лог Playwright.
"on": [push, pull_request]
# GitHub запустит workflow после push и при событиях pull_request.
jobs:
# Здесь перечислены джобы, которые GitHub может запустить.
  tests:
  # В джобе tests идут установка зависимостей и запуск учебных спек.
    runs-on: ubuntu-latest
    # GitHub создаст для этой джобы отдельную машину с Ubuntu.
    steps:
    # Шаги идут сверху вниз. Следующий использует файлы и программы, подготовленные предыдущими.
      - uses: actions/checkout@v6
      # Checkout копирует файлы коммита или Pull Request на машину джобы.
      - uses: actions/setup-node@v6
      # Setup Node готовит node и npm, которые понадобятся следующим командам.
        with:
        # В with передаем параметр действию setup-node.
          node-version: 22
          # Node.js 22 используется в npm ci и в запуске Playwright ниже.
      - run: npm ci
      # npm ci читает package-lock.json и устанавливает зафиксированные версии пакетов.
      - run: npx playwright install --with-deps chromium
      # Устанавливаем Chromium и системные зависимости до запуска UI-тестов.
      - run: npx playwright test tests/practice-form/practice-form.spec.js tests/accordion/accordion.spec.js tests/api/customers.spec.js tests/database/customers-sql.spec.js --project=chromium
      # Запускаем две UI-спеки, API-спеку и SELECT. В логе каждый тест получит отдельный результат.
        env:
        # Через env передаем значения в эту команду Playwright.
          BASE_URL: ${{ vars.BASE_URL }}
          # Конфиг берет адрес стенда из переменной GitHub BASE_URL.
          QA_EMAIL: ${{ secrets.QA_EMAIL }}
          # Хелпер login читает QA_EMAIL. Значение хранится в секретах репы.
          QA_PASSWORD: ${{ secrets.QA_PASSWORD }}
          # QA_PASSWORD нужен тому же хелперу при входе в учебный аккаунт.
          TRAINING_API_TOKEN: ${{ secrets.TRAINING_API_TOKEN }}
          # API-флоу читает TRAINING_API_TOKEN и передает его клиенту для Bearer-авторизации.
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
