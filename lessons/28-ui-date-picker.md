# 28. Виджеты: выбор даты

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-date-picker)

## Цель урока

Форма может показывать дату в поле и в итоговом блоке. Проверим оба вида ввода и убедимся, что результат совпал с введенными значениями.

- Проверить, что дата и время попадают в результат

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/date-picker под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/date-picker/pages и tests/date-picker/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/date-picker/pages/date_picker_page.js](../tests/date-picker/pages/date_picker_page.js) - DatePickerPage хранит локаторы тренажера "выбор даты" и действия, которые выполняет пользователь.
2. [tests/date-picker/helpers/assertions.js](../tests/date-picker/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSelectedDates.
3. [tests/date-picker/helpers/functions_date_picker.js](../tests/date-picker/helpers/functions_date_picker.js) - Флоу проверки "дата и время попадают в результат". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/date-picker/date-picker.spec.js](../tests/date-picker/date-picker.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

fill() передает браузеру значения в формате HTML-полей. Отдельно проверяем value и текст блока результата: так видно, на каком этапе потерялась дата.

- **date**: HTML-поле для календарной даты в формате YYYY-MM-DD.
- **datetime-local**: HTML-поле для локальных даты и времени в формате YYYY-MM-DDTHH:mm.
- **toHaveValue**: проверка значения самого поля, независимо от текста результата.

## Файл 1 из 4. tests/date-picker/pages/date_picker_page.js

DatePickerPage хранит локаторы тренажера "выбор даты" и действия, которые выполняет пользователь.

- Объявите класс DatePickerPage. В constructor сохраните page и опишите элементы: heading, date, dateTime, result.
- Затем напишите методы open, enterDates. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/date-picker/pages/date_picker_page.js)

## Файл 2 из 4. tests/date-picker/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSelectedDates.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertSelectedDates. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/date-picker/helpers/assertions.js)

## Файл 3 из 4. tests/date-picker/helpers/functions_date_picker.js

Флоу проверки "дата и время попадают в результат". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runDatePickerCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Заполнить дату и время. Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/date-picker/helpers/functions_date_picker.js)

## Файл 4 из 4. tests/date-picker/date-picker.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "дата и время попадают в результат". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/date-picker/date-picker.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- В поле даты остается 2026-10-01, в поле даты со временем - 2026-10-01T12:30. Строка результата содержит выбранные дату и время.

```text
1 passed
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

- В tests/date-picker/helpers/assertions.js замените expect(screen.date).toHaveValue(values.date) на expect(screen.date).toHaveValue("2030-01-01"). Запустите спеку. Дата, введенная из values, отличается от ожидаемой. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Отдельным тестом заполните только дату 2026-11-15.
- Проверьте значение первого поля и текст Дата: 2026-11-15 в результате.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Выбор даты". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
