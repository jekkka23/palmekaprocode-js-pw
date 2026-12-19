# 28. Виджеты: выбор даты

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-date-picker)

## Цель урока

Проверим два независимых поля: дату и дату со временем. Сравним значения input и блока результата.

- Выбрать дату
- Выбрать дату и время

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/date-picker под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/date-picker/pages и tests/date-picker/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 5 файлов.

1. [tests/date-picker/pages/date_picker_page.js](../tests/date-picker/pages/date_picker_page.js) - DatePickerPage хранит XPath элементов тренажера и методы действий.
2. [tests/date-picker/helpers/assertions.js](../tests/date-picker/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/date-picker/helpers/functions_date_picker.js](../tests/date-picker/helpers/functions_date_picker.js) - Один флоу для теста "Выбрать дату".
4. [tests/date-picker/helpers/functions_date_time.js](../tests/date-picker/helpers/functions_date_time.js) - Один флоу для теста "Выбрать дату и время".
5. [tests/date-picker/date-picker.spec.js](../tests/date-picker/date-picker.spec.js) - Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `input type="date"` - Принимает дату в формате YYYY-MM-DD.
- `input type="datetime-local"` - Принимает дату и время в формате YYYY-MM-DDTHH:mm.
- `toHaveValue()` - Проверяет значение поля, а toHaveText() - текст результата.

## Флоу автотеста по шагам

В спеке 2 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Выбрать дату

Функция `runDateCase()` в [tests/date-picker/helpers/functions_date_picker.js](../tests/date-picker/helpers/functions_date_picker.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Выбор даты". Ожидаемый результат. Виден заголовок "Выбор даты".
2. **Заполнить дату.** Заполнить дату. Ожидаемый результат. Дата 2026-10-01, дата и время не выбраны.

### Флоу 2. Выбрать дату и время

Функция `runDateTimeCase()` в [tests/date-picker/helpers/functions_date_time.js](../tests/date-picker/helpers/functions_date_time.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Выбор даты". Ожидаемый результат. Виден заголовок "Выбор даты".
2. **Заполнить дату и время.** Заполнить дату и время. Ожидаемый результат. Дата и время 2026-10-01T12:30, отдельная дата не выбрана.

## Файл 1 из 5. tests/date-picker/pages/date_picker_page.js

DatePickerPage хранит XPath элементов тренажера и методы действий.

- Объявите класс DatePickerPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: enterDate(), enterDateTime().

[Открыть готовый файл](../tests/date-picker/pages/date_picker_page.js)

## Файл 2 из 5. tests/date-picker/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertDate(), assertDateTime().

[Открыть готовый файл](../tests/date-picker/helpers/assertions.js)

## Файл 3 из 5. tests/date-picker/helpers/functions_date_picker.js

Один флоу для теста "Выбрать дату".

- Подключите login, DatePickerPage и ассерты этой проверки.
- Объявите функцию runDateCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Заполнить дату.

[Открыть готовый файл](../tests/date-picker/helpers/functions_date_picker.js)

## Файл 4 из 5. tests/date-picker/helpers/functions_date_time.js

Один флоу для теста "Выбрать дату и время".

- Подключите login, DatePickerPage и ассерты этой проверки.
- Объявите функцию runDateTimeCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Заполнить дату и время.

[Открыть готовый файл](../tests/date-picker/helpers/functions_date_time.js)

## Файл 5 из 5. tests/date-picker/date-picker.spec.js

Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Выбор даты") объявите 2 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/date-picker/date-picker.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Выбрать дату. Дата 2026-10-01, дата и время не выбраны.
- Выбрать дату и время. Дата и время 2026-10-01T12:30, отдельная дата не выбрана.

```text
2 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/date-picker/date-picker.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/date-picker/date-picker.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/date-picker/date-picker.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/date-picker/helpers/assertions.js, в функции assertDate(), замените await expect(screen.dateResult).toHaveText("2026-10-01"); на await expect(screen.dateResult).toHaveText("2026-10-02");. Запустите всю спеку. Упадет тест "Выбрать дату". Итог - 1 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 2 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- Измените дату в enterDate() и ожидаемые значения в assertDate() на 2026-11-15.
- Запустите два теста. Оба должны пройти.

## Практика

Откройте тренажер "Выбор даты". Повторите действия всех 2 тестов вручную и сравните результат с их ожидаемыми значениями.
