# 23. Фреймы: большой и маленький iframe

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-frames)

## Цель урока

Найдем заголовки внутри двух независимых iframe: большого и маленького.

- Проверить большой iframe
- Проверить маленький iframe

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/frames под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/frames/pages и tests/frames/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 5 файлов.

1. [tests/frames/pages/frames_page.js](../tests/frames/pages/frames_page.js) - FramesPage хранит XPath элементов тренажера и локаторы внутри фреймов.
2. [tests/frames/helpers/assertions.js](../tests/frames/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/frames/helpers/functions_frames.js](../tests/frames/helpers/functions_frames.js) - Один флоу для теста "Проверить большой iframe".
4. [tests/frames/helpers/functions_small_frame.js](../tests/frames/helpers/functions_small_frame.js) - Один флоу для теста "Проверить маленький iframe".
5. [tests/frames/frames.spec.js](../tests/frames/frames.spec.js) - Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `iframe` - Отдельный HTML-документ внутри страницы.
- `frameLocator()` - Позволяет применять XPath внутри документа конкретного iframe.
- `toHaveText()` - Сравнивает текст элемента внутри выбранного фрейма.

## Флоу автотеста по шагам

В спеке 2 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Проверить большой iframe

Функция `runLargeFrameCase()` в [tests/frames/helpers/functions_frames.js](../tests/frames/helpers/functions_frames.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Фреймы". Ожидаемый результат. Виден заголовок "Фреймы".
2. **Проверить большой iframe.** Найти большой iframe и его заголовок через frameLocator. Ожидаемый результат. Первый фрейм.

### Флоу 2. Проверить маленький iframe

Функция `runSmallFrameCase()` в [tests/frames/helpers/functions_small_frame.js](../tests/frames/helpers/functions_small_frame.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Фреймы". Ожидаемый результат. Виден заголовок "Фреймы".
2. **Проверить маленький iframe.** Найти маленький iframe и его заголовок через frameLocator. Ожидаемый результат. Второй фрейм.

## Файл 1 из 5. tests/frames/pages/frames_page.js

FramesPage хранит XPath элементов тренажера и локаторы внутри фреймов.

- Объявите класс FramesPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Для каждого фрейма создайте собственный локатор содержимого через frameLocator().

[Открыть готовый файл](../tests/frames/pages/frames_page.js)

## Файл 2 из 5. tests/frames/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertLargeFrame(), assertSmallFrame().

[Открыть готовый файл](../tests/frames/helpers/assertions.js)

## Файл 3 из 5. tests/frames/helpers/functions_frames.js

Один флоу для теста "Проверить большой iframe".

- Подключите login, FramesPage и ассерты этой проверки.
- Объявите функцию runLargeFrameCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Проверить большой iframe.

[Открыть готовый файл](../tests/frames/helpers/functions_frames.js)

## Файл 4 из 5. tests/frames/helpers/functions_small_frame.js

Один флоу для теста "Проверить маленький iframe".

- Подключите login, FramesPage и ассерты этой проверки.
- Объявите функцию runSmallFrameCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Проверить маленький iframe.

[Открыть готовый файл](../tests/frames/helpers/functions_small_frame.js)

## Файл 5 из 5. tests/frames/frames.spec.js

Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Фреймы") объявите 2 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/frames/frames.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Проверить большой iframe. Первый фрейм.
- Проверить маленький iframe. Второй фрейм.

```text
2 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/frames/frames.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/frames/frames.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/frames/frames.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/frames/helpers/assertions.js, в функции assertLargeFrame(), замените Первый фрейм на Другой фрейм. Запустите всю спеку. Упадет тест "Проверить большой iframe". Итог - 1 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 2 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- Добавьте проверку видимости заголовков largeHeading и smallHeading через toBeVisible().
- Запустите два теста. Оба должны пройти.

## Практика

Откройте тренажер "Фреймы". Повторите действия всех 2 тестов вручную и сравните результат с их ожидаемыми значениями.
