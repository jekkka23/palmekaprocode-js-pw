# 34. Виджеты: селекты

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-select-menu)

## Цель урока

В форме встречаются обычные и множественные select. Проверим выбранные value каждого поля и собранный итог.

- Проверить, что селекты сохраняют одиночный и множественный выбор

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/select-menu под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/select-menu/pages и tests/select-menu/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/select-menu/pages/select_menu_page.js](../tests/select-menu/pages/select_menu_page.js) - SelectMenuPage хранит локаторы тренажера "селекты" и действия, которые выполняет пользователь.
2. [tests/select-menu/helpers/assertions.js](../tests/select-menu/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSelectedOptions.
3. [tests/select-menu/helpers/functions_select_menu.js](../tests/select-menu/helpers/functions_select_menu.js) - Флоу проверки "селекты сохраняют одиночный и множественный выбор". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/select-menu/select-menu.spec.js](../tests/select-menu/select-menu.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

Передаем значения option, а не их видимые названия. Для multiple передаем массив из двух цветов и сверяем итоговый текст.

- **selectOption**: выбор option по ее value в HTML-селекте.
- **multiple**: режим выбора нескольких option в одном select.
- **toHaveValues**: проверка массива выбранных value у множественного селекта.

## Файл 1 из 4. tests/select-menu/pages/select_menu_page.js

SelectMenuPage хранит локаторы тренажера "селекты" и действия, которые выполняет пользователь.

- Объявите класс SelectMenuPage. В constructor сохраните page и опишите элементы: heading, value, role, colors, result.
- Затем напишите методы open, selectOptions. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/select-menu/pages/select_menu_page.js)

## Файл 2 из 4. tests/select-menu/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSelectedOptions.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertSelectedOptions. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/select-menu/helpers/assertions.js)

## Файл 3 из 4. tests/select-menu/helpers/functions_select_menu.js

Флоу проверки "селекты сохраняют одиночный и множественный выбор". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runSelectMenuCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Выбрать значения трех списков. Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/select-menu/helpers/functions_select_menu.js)

## Файл 4 из 4. tests/select-menu/select-menu.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "селекты сохраняют одиночный и множественный выбор". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/select-menu/select-menu.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Остаются значения group-two и mentor. В множественном списке выбраны Красный и Синий, оба цвета видны в результате.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/select-menu/select-menu.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/select-menu/select-menu.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/select-menu/select-menu.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/select-menu/helpers/assertions.js замените toHaveValues(values.colors) на toHaveValues(["Красный"]). Запустите спеку. В множественном списке выбраны два цвета, а ожидается один. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Отдельным тестом выберите value root, роль admin и цвета Зеленый и Черный.
- Проверьте value каждого поля и текст результата через XPath.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Селекты". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
