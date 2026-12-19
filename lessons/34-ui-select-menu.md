# 34. Виджеты: селекты

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-select-menu)

## Цель урока

Проверим три отдельные поля: значение, роль и множественный выбор цветов. Сравним селекты и выведенные значения.

- Выбрать значение
- Выбрать роль
- Выбрать несколько цветов

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/select-menu под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/select-menu/pages и tests/select-menu/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 6 файлов.

1. [tests/select-menu/pages/select_menu_page.js](../tests/select-menu/pages/select_menu_page.js) - SelectMenuPage хранит XPath элементов тренажера и методы действий.
2. [tests/select-menu/helpers/assertions.js](../tests/select-menu/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/select-menu/helpers/functions_select_menu.js](../tests/select-menu/helpers/functions_select_menu.js) - Один флоу для теста "Выбрать значение".
4. [tests/select-menu/helpers/functions_role_select.js](../tests/select-menu/helpers/functions_role_select.js) - Один флоу для теста "Выбрать роль".
5. [tests/select-menu/helpers/functions_colors_select.js](../tests/select-menu/helpers/functions_colors_select.js) - Один флоу для теста "Выбрать несколько цветов".
6. [tests/select-menu/select-menu.spec.js](../tests/select-menu/select-menu.spec.js) - Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `selectOption()` - Выбирает option по value или видимой подписи label.
- `toHaveValues()` - Сравнивает все выбранные значения селекта multiple.

## Флоу автотеста по шагам

В спеке 3 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Выбрать значение

Функция `runValueSelectCase()` в [tests/select-menu/helpers/functions_select_menu.js](../tests/select-menu/helpers/functions_select_menu.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Селекты". Ожидаемый результат. Виден заголовок "Селекты".
2. **Выбрать "Группа 1, вариант B".** Выбрать "Группа 1, вариант B". Ожидаемый результат. Выбрано group-two.

### Флоу 2. Выбрать роль

Функция `runRoleSelectCase()` в [tests/select-menu/helpers/functions_role_select.js](../tests/select-menu/helpers/functions_role_select.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Селекты". Ожидаемый результат. Виден заголовок "Селекты".
2. **Выбрать "Наставник".** Выбрать "Наставник". Ожидаемый результат. Выбрано mentor.

### Флоу 3. Выбрать несколько цветов

Функция `runColorsSelectCase()` в [tests/select-menu/helpers/functions_colors_select.js](../tests/select-menu/helpers/functions_colors_select.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Селекты". Ожидаемый результат. Виден заголовок "Селекты".
2. **Выбрать Красный и Синий.** Выбрать Красный и Синий. Ожидаемый результат. Выбраны два цвета.
3. **Снять Красный.** Снять Красный. Ожидаемый результат. Остался Синий.

## Файл 1 из 6. tests/select-menu/pages/select_menu_page.js

SelectMenuPage хранит XPath элементов тренажера и методы действий.

- Объявите класс SelectMenuPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: selectValue(), selectRole(), selectColors(), removeRed().

[Открыть готовый файл](../tests/select-menu/pages/select_menu_page.js)

## Файл 2 из 6. tests/select-menu/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertValue(), assertRole(), assertColors(), assertOnlyBlue().

[Открыть готовый файл](../tests/select-menu/helpers/assertions.js)

## Файл 3 из 6. tests/select-menu/helpers/functions_select_menu.js

Один флоу для теста "Выбрать значение".

- Подключите login, SelectMenuPage и ассерты этой проверки.
- Объявите функцию runValueSelectCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Выбрать "Группа 1, вариант B".

[Открыть готовый файл](../tests/select-menu/helpers/functions_select_menu.js)

## Файл 4 из 6. tests/select-menu/helpers/functions_role_select.js

Один флоу для теста "Выбрать роль".

- Подключите login, SelectMenuPage и ассерты этой проверки.
- Объявите функцию runRoleSelectCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Выбрать "Наставник".

[Открыть готовый файл](../tests/select-menu/helpers/functions_role_select.js)

## Файл 5 из 6. tests/select-menu/helpers/functions_colors_select.js

Один флоу для теста "Выбрать несколько цветов".

- Подключите login, SelectMenuPage и ассерты этой проверки.
- Объявите функцию runColorsSelectCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Выбрать Красный и Синий.
- Шаг 3. Снять Красный.

[Открыть готовый файл](../tests/select-menu/helpers/functions_colors_select.js)

## Файл 6 из 6. tests/select-menu/select-menu.spec.js

Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Селекты") объявите 3 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/select-menu/select-menu.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Выбрать значение. Выбрано group-two.
- Выбрать роль. Выбрано mentor.
- Выбрать несколько цветов. Остался Синий.

```text
3 passed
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

- В tests/select-menu/helpers/assertions.js, в функции assertRole(), замените await expect(screen.roleResult).toHaveText("mentor"); на await expect(screen.roleResult).toHaveText("admin");. Запустите всю спеку. Упадет тест "Выбрать роль". Итог - 2 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 3 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В selectRole() выберите "Администратор", а в assertRole() ожидайте admin.
- Запустите три теста. Все должны пройти.

## Практика

Откройте тренажер "Селекты". Повторите действия всех 3 тестов вручную и сравните результат с их ожидаемыми значениями.
