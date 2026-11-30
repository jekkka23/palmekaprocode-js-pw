# 21. Окна и уведомления: новая вкладка

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-browser-windows)

## Цель урока

Кнопка может открыть новую вкладку, и проверка старой страницы не покажет ее содержимое. Тест заранее начнет ждать popup, нажмет кнопку и проверит заголовок и текст уже в новой вкладке.

- Проверить, что кнопка открывает новую вкладку с текстом

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/browser-windows под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/browser-windows/pages и tests/browser-windows/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/browser-windows/pages/browser_windows_page.js](../tests/browser-windows/pages/browser_windows_page.js) - BrowserWindowsPage хранит локаторы тренажера "новая вкладка" и действия, которые выполняет пользователь.
2. [tests/browser-windows/helpers/assertions.js](../tests/browser-windows/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertPopupContent.
3. [tests/browser-windows/helpers/functions_browser_windows.js](../tests/browser-windows/helpers/functions_browser_windows.js) - Флоу проверки "кнопка открывает новую вкладку с текстом". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/browser-windows/browser-windows.spec.js](../tests/browser-windows/browser-windows.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

Сначала создаем ожидание popup, потом нажимаем кнопку по XPath, затем получаем новый page. В нем тоже используем XPath для заголовка и текста.

- **popup**: событие Playwright при открытии новой вкладки из текущей страницы.
- **waitForEvent**: ожидание события, которое надо создать до действия, вызывающего событие.
- **Новая вкладка**: отдельный page со своим DOM; XPath из старой вкладки не найдет ее заголовок.

## Файл 1 из 4. tests/browser-windows/pages/browser_windows_page.js

BrowserWindowsPage хранит локаторы тренажера "новая вкладка" и действия, которые выполняет пользователь.

- Объявите класс BrowserWindowsPage. В constructor сохраните page и опишите элементы: heading, newTab.
- Затем напишите методы open, openNewTab. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/browser-windows/pages/browser_windows_page.js)

## Файл 2 из 4. tests/browser-windows/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertPopupContent.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertPopupContent. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/browser-windows/helpers/assertions.js)

## Файл 3 из 4. tests/browser-windows/helpers/functions_browser_windows.js

Флоу проверки "кнопка открывает новую вкладку с текстом". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runBrowserWindowsCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Открыть дочернюю вкладку. Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/browser-windows/helpers/functions_browser_windows.js)

## Файл 4 из 4. tests/browser-windows/browser-windows.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "кнопка открывает новую вкладку с текстом". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/browser-windows/browser-windows.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- В новой вкладке видны заголовок "Новая вкладка" и пояснение об отдельной странице.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/browser-windows/browser-windows.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/browser-windows/browser-windows.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/browser-windows/browser-windows.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/browser-windows/helpers/assertions.js замените expect(screen.popupHeading).toBeVisible() на expect(screen.popupHeading).toHaveText("Другая вкладка"). Запустите спеку. Дочерняя вкладка откроется с исходным заголовком. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Добавьте отдельную проверку кнопки new-window-message через XPath.
- Дождитесь popup и проверьте в нем заголовок "Учебное сообщение".
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Окна браузера". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
