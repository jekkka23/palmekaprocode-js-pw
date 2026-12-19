# 32. Виджеты: подсказки

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-tooltips)

## Цель урока

Проверим подсказки у кнопки, поля и текста. Используем наведение мышью и фокус поля.

- Проверить подсказку кнопки
- Проверить подсказку поля
- Проверить подсказку текста

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/tooltips под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/tooltips/pages и tests/tooltips/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 6 файлов.

1. [tests/tooltips/pages/tooltips_page.js](../tests/tooltips/pages/tooltips_page.js) - TooltipsPage хранит XPath элементов тренажера и методы действий.
2. [tests/tooltips/helpers/assertions.js](../tests/tooltips/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/tooltips/helpers/functions_tooltips.js](../tests/tooltips/helpers/functions_tooltips.js) - Один флоу для теста "Проверить подсказку кнопки".
4. [tests/tooltips/helpers/functions_input_tooltip.js](../tests/tooltips/helpers/functions_input_tooltip.js) - Один флоу для теста "Проверить подсказку поля".
5. [tests/tooltips/helpers/functions_text_tooltip.js](../tests/tooltips/helpers/functions_text_tooltip.js) - Один флоу для теста "Проверить подсказку текста".
6. [tests/tooltips/tooltips.spec.js](../tests/tooltips/tooltips.spec.js) - Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `hover()` - Наводит курсор на элемент.
- `focus()` - Переводит фокус на поле ввода.
- `::after` - CSS-псевдоэлемент, который показывает подсказку.
- `expect.poll()` - Повторяет чтение вычисленного CSS до ожидаемого состояния.

## Флоу автотеста по шагам

В спеке 3 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Проверить подсказку кнопки

Функция `runButtonTooltipCase()` в [tests/tooltips/helpers/functions_tooltips.js](../tests/tooltips/helpers/functions_tooltips.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Подсказки". Ожидаемый результат. Виден заголовок "Подсказки".
2. **Навести указатель на кнопку.** Навести указатель на кнопку. Ожидаемый результат. Видна подсказка "Подсказка у кнопки".

### Флоу 2. Проверить подсказку поля

Функция `runInputTooltipCase()` в [tests/tooltips/helpers/functions_input_tooltip.js](../tests/tooltips/helpers/functions_input_tooltip.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Подсказки". Ожидаемый результат. Виден заголовок "Подсказки".
2. **Сфокусироваться на поле.** Сфокусироваться на поле. Ожидаемый результат. Видна подсказка "Подсказка у поля".

### Флоу 3. Проверить подсказку текста

Функция `runTextTooltipCase()` в [tests/tooltips/helpers/functions_text_tooltip.js](../tests/tooltips/helpers/functions_text_tooltip.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Подсказки". Ожидаемый результат. Виден заголовок "Подсказки".
2. **Навести указатель на текст.** Навести указатель на текст. Ожидаемый результат. Видна подсказка "Подсказка у текста".

## Файл 1 из 6. tests/tooltips/pages/tooltips_page.js

TooltipsPage хранит XPath элементов тренажера и методы действий.

- Объявите класс TooltipsPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: hoverButton(), focusInput(), hoverText().

[Открыть готовый файл](../tests/tooltips/pages/tooltips_page.js)

## Файл 2 из 6. tests/tooltips/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertButtonTooltip(), assertInputTooltip(), assertTextTooltip().

[Открыть готовый файл](../tests/tooltips/helpers/assertions.js)

## Файл 3 из 6. tests/tooltips/helpers/functions_tooltips.js

Один флоу для теста "Проверить подсказку кнопки".

- Подключите login, TooltipsPage и ассерты этой проверки.
- Объявите функцию runButtonTooltipCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Навести указатель на кнопку.

[Открыть готовый файл](../tests/tooltips/helpers/functions_tooltips.js)

## Файл 4 из 6. tests/tooltips/helpers/functions_input_tooltip.js

Один флоу для теста "Проверить подсказку поля".

- Подключите login, TooltipsPage и ассерты этой проверки.
- Объявите функцию runInputTooltipCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Сфокусироваться на поле.

[Открыть готовый файл](../tests/tooltips/helpers/functions_input_tooltip.js)

## Файл 5 из 6. tests/tooltips/helpers/functions_text_tooltip.js

Один флоу для теста "Проверить подсказку текста".

- Подключите login, TooltipsPage и ассерты этой проверки.
- Объявите функцию runTextTooltipCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Навести указатель на текст.

[Открыть готовый файл](../tests/tooltips/helpers/functions_text_tooltip.js)

## Файл 6 из 6. tests/tooltips/tooltips.spec.js

Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Подсказки") объявите 3 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/tooltips/tooltips.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Проверить подсказку кнопки. Видна подсказка "Подсказка у кнопки".
- Проверить подсказку поля. Видна подсказка "Подсказка у поля".
- Проверить подсказку текста. Видна подсказка "Подсказка у текста".

```text
3 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/tooltips/tooltips.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/tooltips/tooltips.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/tooltips/tooltips.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/tooltips/helpers/assertions.js, в функции assertTextTooltip(), замените await expect(screen.textWrapper).toHaveAttribute("data-tip", "Подсказка у текста"); на await expect(screen.textWrapper).toHaveAttribute("data-tip", "Другая подсказка");. Запустите всю спеку. Упадет тест "Проверить подсказку текста". Итог - 2 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 3 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В hoverText() используйте focus() вместо hover().
- Запустите три теста: подсказка текста должна появиться и при фокусе.

## Практика

Откройте тренажер "Подсказки". Повторите действия всех 3 тестов вручную и сравните результат с их ожидаемыми значениями.
