# 21. Окна браузера: вкладка, окно и сообщение

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-browser-windows)

## Цель урока

Научимся работать со страницами, которые открываются после клика. Для каждой из трех кнопок тренажера напишем отдельный тест: дождемся события popup, получим новый объект Page и проверим заголовок и текст.

- Проверить кнопку "Открыть новую вкладку"
- Проверить кнопку "Открыть новое окно"
- Проверить кнопку "Открыть сообщение"

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/browser-windows под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/browser-windows/pages и tests/browser-windows/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 6 файлов.

1. [tests/browser-windows/pages/browser_windows_page.js](../tests/browser-windows/pages/browser_windows_page.js) - BrowserWindowsPage хранит локаторы трех кнопок и методы openNewTab(), openNewWindow(), openMessage().
2. [tests/browser-windows/helpers/assertions.js](../tests/browser-windows/helpers/assertions.js) - В assertions.js проверяем заголовок тренажера и тексты трех открываемых страниц.
3. [tests/browser-windows/helpers/functions_browser_windows.js](../tests/browser-windows/helpers/functions_browser_windows.js) - Один флоу для теста "Кнопка открывает новую вкладку".
4. [tests/browser-windows/helpers/functions_open_new_window.js](../tests/browser-windows/helpers/functions_open_new_window.js) - Один флоу для теста "Кнопка открывает новое окно".
5. [tests/browser-windows/helpers/functions_open_message.js](../tests/browser-windows/helpers/functions_open_message.js) - Один флоу для теста "Кнопка открывает сообщение".
6. [tests/browser-windows/browser-windows.spec.js](../tests/browser-windows/browser-windows.spec.js) - Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

Сначала сохраняем Promise события popup, затем нажимаем кнопку и получаем открывшуюся страницу через await. Все три кнопки используют одно событие. XPath заголовка и текста применяем к новому объекту Page.

- `Promise` - Объект, который хранит будущий результат операции. Здесь его результатом становится открывшаяся страница.
- `popup` - Событие Playwright, которое возникает, когда исходная страница открывает другую вкладку или окно.
- `page.waitForEvent()` - Начинает ожидание события. Для popup вызываем метод до клика, а await ставим после клика, чтобы получить новую страницу.
- `Page` - Объект Playwright для работы с вкладкой или окном. У каждой открывшейся страницы свой Page и свои локаторы.
- `toHaveText()` - Дожидается совпадения полного текста элемента с ожидаемой строкой.

## Флоу автотеста по шагам

В спеке 3 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Кнопка открывает новую вкладку

Функция `runOpenNewTabCase()` в [tests/browser-windows/helpers/functions_browser_windows.js](../tests/browser-windows/helpers/functions_browser_windows.js).

Есть учебный аккаунт с доступом к тренажерам.

1. **Войти и открыть тренажер.** Войти под учебным аккаунтом и открыть тренажер "Окна браузера". Ожидаемый результат. Виден заголовок "Окна браузера".
2. **Открыть новую вкладку.** Начать ждать popup, нажать кнопку "Открыть новую вкладку" и получить Page. Ожидаемый результат. Открылась страница с содержимым "Новая вкладка".
3. **Проверить новую вкладку.** Сравнить заголовок и абзац на открывшейся странице. Ожидаемый результат. Заголовок "Новая вкладка". Текст "Это отдельная страница для проверки переключения вкладок.".

### Флоу 2. Кнопка открывает новое окно

Функция `runOpenNewWindowCase()` в [tests/browser-windows/helpers/functions_open_new_window.js](../tests/browser-windows/helpers/functions_open_new_window.js).

Есть учебный аккаунт с доступом к тренажерам.

1. **Войти и открыть тренажер.** Войти под учебным аккаунтом и открыть тренажер "Окна браузера". Ожидаемый результат. Виден заголовок "Окна браузера".
2. **Открыть новое окно.** Начать ждать popup, нажать кнопку "Открыть новое окно" и получить Page. Ожидаемый результат. Открылась страница с содержимым "Новое окно".
3. **Проверить новое окно.** Сравнить заголовок и абзац на открывшейся странице. Ожидаемый результат. Заголовок "Новое окно". Текст "Проверьте размер, заголовок и возврат в исходное окно.".

### Флоу 3. Кнопка открывает сообщение

Функция `runOpenMessageCase()` в [tests/browser-windows/helpers/functions_open_message.js](../tests/browser-windows/helpers/functions_open_message.js).

Есть учебный аккаунт с доступом к тренажерам.

1. **Войти и открыть тренажер.** Войти под учебным аккаунтом и открыть тренажер "Окна браузера". Ожидаемый результат. Виден заголовок "Окна браузера".
2. **Открыть сообщение.** Начать ждать popup, нажать кнопку "Открыть сообщение" и получить Page. Ожидаемый результат. Открылась страница с содержимым "Учебное сообщение".
3. **Проверить сообщение.** Сравнить заголовок и абзац на открывшейся странице. Ожидаемый результат. Заголовок "Учебное сообщение". Текст "Автотест должен найти этот текст в новом контексте браузера.".

## Файл 1 из 6. tests/browser-windows/pages/browser_windows_page.js

BrowserWindowsPage хранит локаторы трех кнопок и методы openNewTab(), openNewWindow(), openMessage().

- В constructor сохраните page, heading и локаторы newTabButton, newWindowButton, messageButton.
- В open() перейдите на тренажер. Для каждой кнопки напишите отдельный метод: openNewTab(), openNewWindow(), openMessage().
- В каждом методе подготовьте ожидание popup до клика. После клика получите Page и создайте два локатора в открывшейся странице.

[Открыть готовый файл](../tests/browser-windows/pages/browser_windows_page.js)

## Файл 2 из 6. tests/browser-windows/helpers/assertions.js

В assertions.js проверяем заголовок тренажера и тексты трех открываемых страниц.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen(), assertNewTabContent(), assertNewWindowContent(), assertMessageContent(). В каждой проверке результата сравните заголовок и полный текст через toHaveText().

[Открыть готовый файл](../tests/browser-windows/helpers/assertions.js)

## Файл 3 из 6. tests/browser-windows/helpers/functions_browser_windows.js

Один флоу для теста "Кнопка открывает новую вкладку".

- Подключите login, BrowserWindowsPage и ассерты этой проверки.
- Объявите функцию runOpenNewTabCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Открыть новую вкладку.
- Шаг 3. Проверить новую вкладку.
- В конце каждого шага добавьте await page.waitForTimeout(3000).

[Открыть готовый файл](../tests/browser-windows/helpers/functions_browser_windows.js)

## Файл 4 из 6. tests/browser-windows/helpers/functions_open_new_window.js

Один флоу для теста "Кнопка открывает новое окно".

- Подключите login, BrowserWindowsPage и ассерты этой проверки.
- Объявите функцию runOpenNewWindowCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Открыть новое окно.
- Шаг 3. Проверить новое окно.
- В конце каждого шага добавьте await page.waitForTimeout(3000).

[Открыть готовый файл](../tests/browser-windows/helpers/functions_open_new_window.js)

## Файл 5 из 6. tests/browser-windows/helpers/functions_open_message.js

Один флоу для теста "Кнопка открывает сообщение".

- Подключите login, BrowserWindowsPage и ассерты этой проверки.
- Объявите функцию runOpenMessageCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Открыть сообщение.
- Шаг 3. Проверить сообщение.
- В конце каждого шага добавьте await page.waitForTimeout(3000).

[Открыть готовый файл](../tests/browser-windows/helpers/functions_open_message.js)

## Файл 6 из 6. tests/browser-windows/browser-windows.spec.js

Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Окна браузера") объявите 3 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/browser-windows/browser-windows.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- "Новая вкладка" - Это отдельная страница для проверки переключения вкладок.
- "Новое окно" - Проверьте размер, заголовок и возврат в исходное окно.
- "Учебное сообщение" - Автотест должен найти этот текст в новом контексте браузера.

```text
3 passed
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

- В tests/browser-windows/helpers/assertions.js замените ожидаемый заголовок "Новое окно" на "Другое окно". Запустите всю спеку. Упадет только тест "Кнопка открывает новое окно", остальные два пройдут. Итог - 2 passed, 1 failed.
- Верните заголовок "Новое окно". Запустите спеку повторно. Итог - 3 passed.

## Домашнее задание

Расширьте проверку сообщения еще одним ассертом.

- В openMessage() создайте дополнительный XPath к тегу b в открывшейся странице.
- В assertMessageContent() проверьте текст "ЗАКРЫТАЯ ШКОЛА ТЕСТИРОВАНИЯ" через toHaveText().
- Запустите спеку. Все три теста должны пройти.

## Практика

Нажмите по очереди все три кнопки тренажера "Окна браузера". Сравните заголовок и текст каждой открывшейся страницы с соответствующим тестом.
