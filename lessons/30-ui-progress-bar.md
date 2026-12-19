# 30. Виджеты: прогресс-бар

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-progress-bar)

## Цель урока

Проверим запуск до 100%, остановку на промежуточном значении и сброс в ноль.

- Запустить прогресс до 100%
- Остановить прогресс
- Сбросить прогресс

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/progress-bar под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/progress-bar/pages и tests/progress-bar/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 6 файлов.

1. [tests/progress-bar/pages/progress_bar_page.js](../tests/progress-bar/pages/progress_bar_page.js) - ProgressBarPage хранит XPath элементов тренажера и методы действий.
2. [tests/progress-bar/helpers/assertions.js](../tests/progress-bar/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/progress-bar/helpers/functions_progress_bar.js](../tests/progress-bar/helpers/functions_progress_bar.js) - Один флоу для теста "Запустить прогресс до 100%".
4. [tests/progress-bar/helpers/functions_progress_stop.js](../tests/progress-bar/helpers/functions_progress_stop.js) - Один флоу для теста "Остановить прогресс".
5. [tests/progress-bar/helpers/functions_progress_reset.js](../tests/progress-bar/helpers/functions_progress_reset.js) - Один флоу для теста "Сбросить прогресс".
6. [tests/progress-bar/progress-bar.spec.js](../tests/progress-bar/progress-bar.spec.js) - Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `aria-valuenow` - Текущее числовое значение прогресс-бара.
- `timeout` - Для завершения прогресса даем ассерту до 15 секунд, поскольку счетчик увеличивается постепенно.
- `getAttribute()` - Читает значение атрибута, чтобы сравнить прогресс до и после остановки.

## Флоу автотеста по шагам

В спеке 3 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Запустить прогресс до 100%

Функция `runProgressCompleteCase()` в [tests/progress-bar/helpers/functions_progress_bar.js](../tests/progress-bar/helpers/functions_progress_bar.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Прогресс-бар". Ожидаемый результат. Виден заголовок "Прогресс-бар".
2. **Запустить прогресс.** Запустить прогресс. Ожидаемый результат. Прогресс увеличивается, кнопка "Остановить".
3. **Дождаться 100%.** Дождаться завершения прогресса. Ожидаемый результат. 100%, кнопка "Готово".

### Флоу 2. Остановить прогресс

Функция `runProgressStopCase()` в [tests/progress-bar/helpers/functions_progress_stop.js](../tests/progress-bar/helpers/functions_progress_stop.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Прогресс-бар". Ожидаемый результат. Виден заголовок "Прогресс-бар".
2. **Запустить прогресс.** Запустить прогресс. Ожидаемый результат. Прогресс увеличивается.
3. **Остановить прогресс.** Остановить прогресс. Ожидаемый результат. Значение остановилось, кнопка "Запустить".

### Флоу 3. Сбросить прогресс

Функция `runProgressResetCase()` в [tests/progress-bar/helpers/functions_progress_reset.js](../tests/progress-bar/helpers/functions_progress_reset.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Прогресс-бар". Ожидаемый результат. Виден заголовок "Прогресс-бар".
2. **Запустить прогресс.** Запустить прогресс. Ожидаемый результат. Прогресс увеличивается.
3. **Сбросить прогресс.** Сбросить прогресс. Ожидаемый результат. 0%, кнопка "Запустить".

## Файл 1 из 6. tests/progress-bar/pages/progress_bar_page.js

ProgressBarPage хранит XPath элементов тренажера и методы действий.

- Объявите класс ProgressBarPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: startProgress(), stopProgress(), resetProgress().

[Открыть готовый файл](../tests/progress-bar/pages/progress_bar_page.js)

## Файл 2 из 6. tests/progress-bar/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertProgressStarted(), assertProgressComplete(), assertProgressStopped(), assertProgressReset().

[Открыть готовый файл](../tests/progress-bar/helpers/assertions.js)

## Файл 3 из 6. tests/progress-bar/helpers/functions_progress_bar.js

Один флоу для теста "Запустить прогресс до 100%".

- Подключите login, ProgressBarPage и ассерты этой проверки.
- Объявите функцию runProgressCompleteCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Запустить прогресс.
- Шаг 3. Дождаться 100%.

[Открыть готовый файл](../tests/progress-bar/helpers/functions_progress_bar.js)

## Файл 4 из 6. tests/progress-bar/helpers/functions_progress_stop.js

Один флоу для теста "Остановить прогресс".

- Подключите login, ProgressBarPage и ассерты этой проверки.
- Объявите функцию runProgressStopCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Запустить прогресс.
- Шаг 3. Остановить прогресс.

[Открыть готовый файл](../tests/progress-bar/helpers/functions_progress_stop.js)

## Файл 5 из 6. tests/progress-bar/helpers/functions_progress_reset.js

Один флоу для теста "Сбросить прогресс".

- Подключите login, ProgressBarPage и ассерты этой проверки.
- Объявите функцию runProgressResetCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Запустить прогресс.
- Шаг 3. Сбросить прогресс.

[Открыть готовый файл](../tests/progress-bar/helpers/functions_progress_reset.js)

## Файл 6 из 6. tests/progress-bar/progress-bar.spec.js

Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Прогресс-бар") объявите 3 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/progress-bar/progress-bar.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Запустить прогресс до 100%. 100%, кнопка "Готово".
- Остановить прогресс. Значение остановилось, кнопка "Запустить".
- Сбросить прогресс. 0%, кнопка "Запустить".

```text
3 passed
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

- В tests/progress-bar/helpers/assertions.js, в функции assertProgressComplete(), замените await expect(screen.percent).toHaveText("100%"); на await expect(screen.percent).toHaveText("99%");. Запустите всю спеку. Упадет тест "Запустить прогресс до 100%". Итог - 2 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 3 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В тесте остановки запустите счетчик повторно и дождитесь завершения через assertProgressComplete().
- Запустите все три теста.

## Практика

Откройте тренажер "Прогресс-бар". Повторите действия всех 3 тестов вручную и сравните результат с их ожидаемыми значениями.
