# 36. Взаимодействия: выбор элементов

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/playwright-interactions)

## Цель урока

Проверим выбор одной карточки, снятие выбора, выбор нескольких и сброс всех выбранных карточек.

- Выбрать и снять один элемент
- Выбрать и снять все элементы

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/selectable под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/selectable/pages и tests/selectable/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 5 файлов.

1. [tests/selectable/pages/selectable_page.js](../tests/selectable/pages/selectable_page.js) - SelectablePage хранит XPath элементов тренажера и методы действий.
2. [tests/selectable/helpers/assertions.js](../tests/selectable/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/selectable/helpers/functions_selectable.js](../tests/selectable/helpers/functions_selectable.js) - Один флоу для теста "Выбрать и снять один элемент".
4. [tests/selectable/helpers/functions_multiple_selection.js](../tests/selectable/helpers/functions_multiple_selection.js) - Один флоу для теста "Выбрать и снять все элементы".
5. [tests/selectable/selectable.spec.js](../tests/selectable/selectable.spec.js) - Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `aria-pressed` - true у выбранной карточки, false у остальных.
- `locator.all()` - Возвращает массив локаторов найденных элементов, по которому можно пройти циклом.
- `toHaveCount()` - Проверяет количество выбранных карточек.

## Флоу автотеста по шагам

В спеке 2 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Выбрать и снять один элемент

Функция `runSingleSelectionCase()` в [tests/selectable/helpers/functions_selectable.js](../tests/selectable/helpers/functions_selectable.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Выбор элементов". Ожидаемый результат. Виден заголовок "Выбор элементов".
2. **Проверить начальное состояние.** Проверить, что ничего не выбрано. Ожидаемый результат. Ничего.
3. **Выбрать Элемент 1.** Выбрать Элемент 1. Ожидаемый результат. Выбран 1.
4. **Снять Элемент 1.** Снять Элемент 1. Ожидаемый результат. Ничего.

### Флоу 2. Выбрать и снять все элементы

Функция `runMultipleSelectionCase()` в [tests/selectable/helpers/functions_multiple_selection.js](../tests/selectable/helpers/functions_multiple_selection.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Выбор элементов". Ожидаемый результат. Виден заголовок "Выбор элементов".
2. **Выбрать шесть элементов.** Выбрать шесть элементов. Ожидаемый результат. Выбраны 1, 2, 3, 4, 5, 6.
3. **Снять шесть элементов.** Снять шесть элементов. Ожидаемый результат. Ничего.

## Файл 1 из 5. tests/selectable/pages/selectable_page.js

SelectablePage хранит XPath элементов тренажера и методы действий.

- Объявите класс SelectablePage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: toggleFirst(), toggleAll().

[Открыть готовый файл](../tests/selectable/pages/selectable_page.js)

## Файл 2 из 5. tests/selectable/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertEmptySelection(), assertFirstSelected(), assertAllSelected().

[Открыть готовый файл](../tests/selectable/helpers/assertions.js)

## Файл 3 из 5. tests/selectable/helpers/functions_selectable.js

Один флоу для теста "Выбрать и снять один элемент".

- Подключите login, SelectablePage и ассерты этой проверки.
- Объявите функцию runSingleSelectionCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Проверить начальное состояние.
- Шаг 3. Выбрать Элемент 1.
- Шаг 4. Снять Элемент 1.

[Открыть готовый файл](../tests/selectable/helpers/functions_selectable.js)

## Файл 4 из 5. tests/selectable/helpers/functions_multiple_selection.js

Один флоу для теста "Выбрать и снять все элементы".

- Подключите login, SelectablePage и ассерты этой проверки.
- Объявите функцию runMultipleSelectionCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Выбрать шесть элементов.
- Шаг 3. Снять шесть элементов.

[Открыть готовый файл](../tests/selectable/helpers/functions_multiple_selection.js)

## Файл 5 из 5. tests/selectable/selectable.spec.js

Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Выбор элементов") объявите 2 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/selectable/selectable.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Выбрать и снять один элемент. Ничего.
- Выбрать и снять все элементы. Ничего.

```text
2 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/selectable/selectable.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/selectable/selectable.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/selectable/selectable.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/selectable/helpers/assertions.js, в функции assertAllSelected(), замените await expect(screen.result).toHaveText("1, 2, 3, 4, 5, 6"); на await expect(screen.result).toHaveText("1, 2, 3");. Запустите всю спеку. Упадет тест "Выбрать и снять все элементы". Итог - 1 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 2 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- После выбора всех карточек вызовите toggleFirst().
- Проверьте, что в результате остались 2, 3, 4, 5, 6 и выбрано пять карточек.

## Практика

Откройте тренажер "Выбор элементов". Повторите действия всех 2 тестов вручную и сравните результат с их ожидаемыми значениями.
