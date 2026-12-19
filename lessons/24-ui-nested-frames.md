# 24. Вложенные фреймы

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-nested-frames)

## Цель урока

Проверим текст в родительском iframe и во вложенном iframe. Вторая проверка использует два последовательных frameLocator().

- Проверить родительский фрейм
- Проверить вложенный фрейм

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/nested-frames под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/nested-frames/pages и tests/nested-frames/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 5 файлов.

1. [tests/nested-frames/pages/nested_frames_page.js](../tests/nested-frames/pages/nested_frames_page.js) - NestedFramesPage хранит XPath элементов тренажера и локаторы внутри фреймов.
2. [tests/nested-frames/helpers/assertions.js](../tests/nested-frames/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/nested-frames/helpers/functions_nested_frames.js](../tests/nested-frames/helpers/functions_nested_frames.js) - Один флоу для теста "Проверить родительский фрейм".
4. [tests/nested-frames/helpers/functions_child_frame.js](../tests/nested-frames/helpers/functions_child_frame.js) - Один флоу для теста "Проверить вложенный фрейм".
5. [tests/nested-frames/nested-frames.spec.js](../tests/nested-frames/nested-frames.spec.js) - Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `frameLocator()` - Первый вызов выбирает родительский iframe. Второй frameLocator() внутри него выбирает вложенный iframe.
- `locator()` - Ищет абзац в текущем документе фрейма.

## Флоу автотеста по шагам

В спеке 2 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Проверить родительский фрейм

Функция `runParentFrameCase()` в [tests/nested-frames/helpers/functions_nested_frames.js](../tests/nested-frames/helpers/functions_nested_frames.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Вложенные фреймы". Ожидаемый результат. Виден заголовок "Вложенные фреймы".
2. **Проверить родительский фрейм.** Найти абзац внутри parent-frame. Ожидаемый результат. Родительский фрейм.

### Флоу 2. Проверить вложенный фрейм

Функция `runChildFrameCase()` в [tests/nested-frames/helpers/functions_child_frame.js](../tests/nested-frames/helpers/functions_child_frame.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Вложенные фреймы". Ожидаемый результат. Виден заголовок "Вложенные фреймы".
2. **Проверить вложенный фрейм.** Перейти из parent-frame в child-frame и проверить абзац. Ожидаемый результат. Дочерний фрейм.

## Файл 1 из 5. tests/nested-frames/pages/nested_frames_page.js

NestedFramesPage хранит XPath элементов тренажера и локаторы внутри фреймов.

- Объявите класс NestedFramesPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Для каждого фрейма создайте собственный локатор содержимого через frameLocator().

[Открыть готовый файл](../tests/nested-frames/pages/nested_frames_page.js)

## Файл 2 из 5. tests/nested-frames/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertParentFrame(), assertChildFrame().

[Открыть готовый файл](../tests/nested-frames/helpers/assertions.js)

## Файл 3 из 5. tests/nested-frames/helpers/functions_nested_frames.js

Один флоу для теста "Проверить родительский фрейм".

- Подключите login, NestedFramesPage и ассерты этой проверки.
- Объявите функцию runParentFrameCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Проверить родительский фрейм.

[Открыть готовый файл](../tests/nested-frames/helpers/functions_nested_frames.js)

## Файл 4 из 5. tests/nested-frames/helpers/functions_child_frame.js

Один флоу для теста "Проверить вложенный фрейм".

- Подключите login, NestedFramesPage и ассерты этой проверки.
- Объявите функцию runChildFrameCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Проверить вложенный фрейм.

[Открыть готовый файл](../tests/nested-frames/helpers/functions_child_frame.js)

## Файл 5 из 5. tests/nested-frames/nested-frames.spec.js

Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Вложенные фреймы") объявите 2 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/nested-frames/nested-frames.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Проверить родительский фрейм. Родительский фрейм.
- Проверить вложенный фрейм. Дочерний фрейм.

```text
2 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/nested-frames/nested-frames.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/nested-frames/nested-frames.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/nested-frames/nested-frames.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/nested-frames/helpers/assertions.js, в функции assertChildFrame(), замените Дочерний фрейм на Другой фрейм. Запустите всю спеку. Упадет тест "Проверить вложенный фрейм". Итог - 1 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 2 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В assertChildFrame() дополнительно проверьте видимость parent через toBeVisible().
- Запустите оба теста. Оба должны пройти.

## Практика

Откройте тренажер "Вложенные фреймы". Повторите действия всех 2 тестов вручную и сравните результат с их ожидаемыми значениями.
