# 17. Элементы: битые ресурсы

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-broken-links)

## Цель урока

Картинка может занимать место на странице и все равно не загрузиться. Тест сравнит ширину рабочего и битого изображения и проверит адрес битой ссылки, чтобы не считать ее обычным переходом.

- изображение загрузилось
- битое изображение не имеет ширины
- ссылка ведет на отсутствующую страницу

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/broken-links под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/broken-links/pages и tests/broken-links/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 6 файлов.

1. [tests/broken-links/pages/broken_links_page.js](../tests/broken-links/pages/broken_links_page.js) - BrokenResourcesPage хранит локаторы тренажера "битые ресурсы" и действия, которые выполняет пользователь.
2. [tests/broken-links/helpers/assertions.js](../tests/broken-links/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertImageLoaded, assertImageBroken, assertMissingPath.
3. [tests/broken-links/helpers/functions_broken_links.js](../tests/broken-links/helpers/functions_broken_links.js) - Флоу проверки "изображение загрузилось". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/broken-links/helpers/functions_broken_image.js](../tests/broken-links/helpers/functions_broken_image.js) - Флоу проверки "битое изображение не имеет ширины". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
5. [tests/broken-links/helpers/functions_broken_link.js](../tests/broken-links/helpers/functions_broken_link.js) - Флоу проверки "ссылка ведет на отсутствующую страницу". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
6. [tests/broken-links/broken-links.spec.js](../tests/broken-links/broken-links.spec.js) - Одна спека для тренажера. В группе 3 независимых теста, у каждого свой вызов флоу.

## Новые термины

Сначала дожидаемся завершения загрузки рабочего img и убеждаемся, что naturalWidth положителен. Для битого img ждем naturalWidth=0. Адрес broken-link проверяем отдельно; сам HTTP-статус разберем позже в API-блоке.

- **naturalWidth**: фактическая ширина загруженного изображения; у неудачной загрузки равна нулю.
- **evaluate**: чтение DOM-свойства найденного элемента в браузере.
- **toHaveAttribute**: проверка href битой ссылки без перехода на нее.

## Файл 1 из 6. tests/broken-links/pages/broken_links_page.js

BrokenResourcesPage хранит локаторы тренажера "битые ресурсы" и действия, которые выполняет пользователь.

- Объявите класс BrokenResourcesPage. В constructor сохраните page и опишите элементы: heading, validImage, brokenImage, brokenLink.
- Затем напишите методы open. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/broken-links/pages/broken_links_page.js)

## Файл 2 из 6. tests/broken-links/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertImageLoaded, assertImageBroken, assertMissingPath.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertImageLoaded, assertImageBroken, assertMissingPath. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/broken-links/helpers/assertions.js)

## Файл 3 из 6. tests/broken-links/helpers/functions_broken_links.js

Флоу проверки "изображение загрузилось". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runImageCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Проверить ресурс.

[Открыть готовый файл](../tests/broken-links/helpers/functions_broken_links.js)

## Файл 4 из 6. tests/broken-links/helpers/functions_broken_image.js

Флоу проверки "битое изображение не имеет ширины". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runBrokenImageCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Проверить ресурс.

[Открыть готовый файл](../tests/broken-links/helpers/functions_broken_image.js)

## Файл 5 из 6. tests/broken-links/helpers/functions_broken_link.js

Флоу проверки "ссылка ведет на отсутствующую страницу". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runBrokenLinkCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Проверить ресурс.

[Открыть готовый файл](../tests/broken-links/helpers/functions_broken_link.js)

## Файл 6 из 6. tests/broken-links/broken-links.spec.js

Одна спека для тренажера. В группе 3 независимых теста, у каждого свой вызов флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "изображение загрузилось", "битое изображение не имеет ширины", "ссылка ведет на отсутствующую страницу". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/broken-links/broken-links.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- У рабочего изображения naturalWidth больше нуля, у битого после окончания загрузки равен нулю. href битой ссылки равен /practice/page-does-not-exist.

```text
3 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/broken-links/broken-links.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/broken-links/broken-links.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/broken-links/broken-links.spec.js --project=chromium --headed --workers=1 --reporter=list
```

**Запустить только первую проверку**

```bash
npx playwright test tests/broken-links/broken-links.spec.js --project=chromium --grep "изображение загрузилось" --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/broken-links/helpers/assertions.js замените toHaveJSProperty("naturalWidth", 0) на toHaveJSProperty("naturalWidth", 50). Запустите спеку. У битого изображения естественная ширина равна нулю. Две другие проверки ресурсов продолжают проходить. Итог - 2 passed и 1 failed.
- Верните исходную строку. Запустите первый тест по названию, затем всю спеку. Ожидайте 1 passed и 3 passed соответственно.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Добавьте XPath для рабочей ссылки valid-link и проверьте ее href=/practice.
- Сравните обе ссылки руками в браузере и опишите, какая страница открывается.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Битые ссылки и изображения". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
