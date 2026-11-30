# 30. Виджеты: прогресс-бар

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-progress-bar)

## Цель урока

Прогресс идет асинхронно, поэтому фиксированная пауза сделает тест хрупким. Подождем изменения aria-valuenow, сбросим шкалу и проверим возврат к нулю.

- Проверить, что прогресс начинается и сбрасывается

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/progress-bar под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/progress-bar/pages и tests/progress-bar/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/progress-bar/pages/progress_bar_page.js](../tests/progress-bar/pages/progress_bar_page.js) - ProgressBarPage хранит локаторы тренажера "прогресс-бар" и действия, которые выполняет пользователь.
2. [tests/progress-bar/helpers/assertions.js](../tests/progress-bar/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertProgressStarted, assertProgressReset.
3. [tests/progress-bar/helpers/functions_progress_bar.js](../tests/progress-bar/helpers/functions_progress_bar.js) - Флоу проверки "прогресс начинается и сбрасывается". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/progress-bar/progress-bar.spec.js](../tests/progress-bar/progress-bar.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

Playwright сам повторяет проверку, пока число не станет больше нуля. После сброса проверяем точное значение 0 без ручного sleep.

- **aria-valuenow**: текущее число прогресса в доступном HTML.
- **not.toHaveAttribute**: ожидание, пока значение атрибута перестанет равняться заданному.
- **Сброс**: действие, которое возвращает прогресс к 0 и останавливает таймер.

## Файл 1 из 4. tests/progress-bar/pages/progress_bar_page.js

ProgressBarPage хранит локаторы тренажера "прогресс-бар" и действия, которые выполняет пользователь.

- Объявите класс ProgressBarPage. В constructor сохраните page и опишите элементы: heading, bar, start, reset.
- Затем напишите методы open, startProgress, resetProgress. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/progress-bar/pages/progress_bar_page.js)

## Файл 2 из 4. tests/progress-bar/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertProgressStarted, assertProgressReset.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertProgressStarted, assertProgressReset. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/progress-bar/helpers/assertions.js)

## Файл 3 из 4. tests/progress-bar/helpers/functions_progress_bar.js

Флоу проверки "прогресс начинается и сбрасывается". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runProgressBarCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Запустить и дождаться прогресса. Шаг 3. Сбросить и проверить начало.

[Открыть готовый файл](../tests/progress-bar/helpers/functions_progress_bar.js)

## Файл 4 из 4. tests/progress-bar/progress-bar.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "прогресс начинается и сбрасывается". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/progress-bar/progress-bar.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Прогресс отходит от нуля. После сброса aria-valuenow снова равен 0, кнопка подписана "Запустить".

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/progress-bar/progress-bar.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/progress-bar/progress-bar.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/progress-bar/progress-bar.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/progress-bar/helpers/assertions.js замените expect(screen.start).toHaveText("Запустить") на expect(screen.start).toHaveText("Пауза"). Запустите спеку. Сброс уже вернул кнопке начальную подпись. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Отдельным тестом нажмите Запустить и дождитесь ненулевого aria-valuenow.
- Нажмите кнопку еще раз, чтобы остановить таймер, и проверьте текст Запустить.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Прогресс-бар". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
