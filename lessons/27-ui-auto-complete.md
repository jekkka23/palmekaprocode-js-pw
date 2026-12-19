# 27. Виджеты: автодополнение

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-auto-complete)

## Цель урока

Выберем один цвет, несколько цветов, удалим один тег и проверим отсутствие подсказок для неизвестного значения.

- Выбрать один цвет
- Выбрать несколько цветов
- Удалить выбранный цвет
- Неизвестный цвет без подсказок

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/auto-complete под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/auto-complete/pages и tests/auto-complete/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 7 файлов.

1. [tests/auto-complete/pages/auto_complete_page.js](../tests/auto-complete/pages/auto_complete_page.js) - AutoCompletePage хранит XPath элементов тренажера и методы действий.
2. [tests/auto-complete/helpers/assertions.js](../tests/auto-complete/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/auto-complete/helpers/functions_auto_complete.js](../tests/auto-complete/helpers/functions_auto_complete.js) - Один флоу для теста "Выбрать один цвет".
4. [tests/auto-complete/helpers/functions_multiple_colors.js](../tests/auto-complete/helpers/functions_multiple_colors.js) - Один флоу для теста "Выбрать несколько цветов".
5. [tests/auto-complete/helpers/functions_remove_color.js](../tests/auto-complete/helpers/functions_remove_color.js) - Один флоу для теста "Удалить выбранный цвет".
6. [tests/auto-complete/helpers/functions_unknown_color.js](../tests/auto-complete/helpers/functions_unknown_color.js) - Один флоу для теста "Неизвестный цвет без подсказок".
7. [tests/auto-complete/auto-complete.spec.js](../tests/auto-complete/auto-complete.spec.js) - Одна спека с 4 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `fill()` - Заполняет поле и вызывает появление подходящих подсказок.
- `toHaveCount()` - Проверяет число выбранных тегов.
- `toBeHidden()` - Проверяет, что тег или список подсказок отсутствует.

## Флоу автотеста по шагам

В спеке 4 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Выбрать один цвет

Функция `runSingleColorCase()` в [tests/auto-complete/helpers/functions_auto_complete.js](../tests/auto-complete/helpers/functions_auto_complete.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Автодополнение". Ожидаемый результат. Виден заголовок "Автодополнение".
2. **Выбрать Синий.** Выбрать Синий. Ожидаемый результат. Один тег Синий, поле очищено.

### Флоу 2. Выбрать несколько цветов

Функция `runMultipleColorsCase()` в [tests/auto-complete/helpers/functions_multiple_colors.js](../tests/auto-complete/helpers/functions_multiple_colors.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Автодополнение". Ожидаемый результат. Виден заголовок "Автодополнение".
2. **Выбрать Синий и Красный.** Ввести начала названий и выбрать обе подсказки. Ожидаемый результат. Два тега: Синий, Красный.

### Флоу 3. Удалить выбранный цвет

Функция `runRemoveColorCase()` в [tests/auto-complete/helpers/functions_remove_color.js](../tests/auto-complete/helpers/functions_remove_color.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Автодополнение". Ожидаемый результат. Виден заголовок "Автодополнение".
2. **Выбрать два цвета.** Добавить Синий и Красный. Ожидаемый результат. Два тега.
3. **Удалить Синий.** Удалить Синий. Ожидаемый результат. Остался тег Красный.

### Флоу 4. Неизвестный цвет без подсказок

Функция `runUnknownColorCase()` в [tests/auto-complete/helpers/functions_unknown_color.js](../tests/auto-complete/helpers/functions_unknown_color.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Автодополнение". Ожидаемый результат. Виден заголовок "Автодополнение".
2. **Ввести неизвестный цвет.** Ввести неизвестный цвет. Ожидаемый результат. Список подсказок скрыт, тегов нет.

## Файл 1 из 7. tests/auto-complete/pages/auto_complete_page.js

AutoCompletePage хранит XPath элементов тренажера и методы действий.

- Объявите класс AutoCompletePage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: chooseBlue(), chooseRed(), removeBlue(), enterUnknownColor().

[Открыть готовый файл](../tests/auto-complete/pages/auto_complete_page.js)

## Файл 2 из 7. tests/auto-complete/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertBlueSelected(), assertTwoColors(), assertOnlyRed(), assertNoSuggestions().

[Открыть готовый файл](../tests/auto-complete/helpers/assertions.js)

## Файл 3 из 7. tests/auto-complete/helpers/functions_auto_complete.js

Один флоу для теста "Выбрать один цвет".

- Подключите login, AutoCompletePage и ассерты этой проверки.
- Объявите функцию runSingleColorCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Выбрать Синий.

[Открыть готовый файл](../tests/auto-complete/helpers/functions_auto_complete.js)

## Файл 4 из 7. tests/auto-complete/helpers/functions_multiple_colors.js

Один флоу для теста "Выбрать несколько цветов".

- Подключите login, AutoCompletePage и ассерты этой проверки.
- Объявите функцию runMultipleColorsCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Выбрать Синий и Красный.

[Открыть готовый файл](../tests/auto-complete/helpers/functions_multiple_colors.js)

## Файл 5 из 7. tests/auto-complete/helpers/functions_remove_color.js

Один флоу для теста "Удалить выбранный цвет".

- Подключите login, AutoCompletePage и ассерты этой проверки.
- Объявите функцию runRemoveColorCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Выбрать два цвета.
- Шаг 3. Удалить Синий.

[Открыть готовый файл](../tests/auto-complete/helpers/functions_remove_color.js)

## Файл 6 из 7. tests/auto-complete/helpers/functions_unknown_color.js

Один флоу для теста "Неизвестный цвет без подсказок".

- Подключите login, AutoCompletePage и ассерты этой проверки.
- Объявите функцию runUnknownColorCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Ввести неизвестный цвет.

[Открыть готовый файл](../tests/auto-complete/helpers/functions_unknown_color.js)

## Файл 7 из 7. tests/auto-complete/auto-complete.spec.js

Одна спека с 4 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Автодополнение") объявите 4 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/auto-complete/auto-complete.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Выбрать один цвет. Один тег Синий, поле очищено.
- Выбрать несколько цветов. Два тега: Синий, Красный.
- Удалить выбранный цвет. Остался тег Красный.
- Неизвестный цвет без подсказок. Список подсказок скрыт, тегов нет.

```text
4 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/auto-complete/auto-complete.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/auto-complete/auto-complete.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/auto-complete/auto-complete.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/auto-complete/helpers/assertions.js, в функции assertBlueSelected(), замените await expect(screen.tags).toHaveCount(1); на await expect(screen.tags).toHaveCount(3);. Запустите всю спеку. Упадет тест "Выбрать один цвет". Итог - 3 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 4 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- Добавьте в runRemoveColorCase() повторный вызов chooseBlue() после удаления.
- Проверьте assertTwoColors(). Удаленный цвет можно выбрать снова.

## Практика

Откройте тренажер "Автодополнение". Повторите действия всех 4 тестов вручную и сравните результат с их ожидаемыми значениями.
