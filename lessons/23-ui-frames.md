# 23. Окна и уведомления: iframe

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-frames)

## Цель урока

XPath основной страницы не проходит внутрь iframe. Тест сначала найдет сам iframe по XPath, перейдет в его DOM через frameLocator и проверит заголовок внутри.

- Проверить, что xPath находит текст внутри iframe

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/frames под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/frames/pages и tests/frames/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/frames/pages/frames_page.js](../tests/frames/pages/frames_page.js) - FramesPage хранит локаторы тренажера "iframe" и действия, которые выполняет пользователь.
2. [tests/frames/helpers/assertions.js](../tests/frames/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertFrameContent.
3. [tests/frames/helpers/functions_frames.js](../tests/frames/helpers/functions_frames.js) - Флоу проверки "XPath находит текст внутри iframe". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/frames/frames.spec.js](../tests/frames/frames.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

page.frameLocator получает XPath самого iframe. Затем locator с XPath ищет h1 в его собственном DOM. Один page.locator на основной странице не увидел бы этот h1.

- **iframe**: встроенный документ со своим DOM внутри страницы.
- **frameLocator**: переход Playwright в DOM найденного iframe.
- **Внутренний XPath**: выражение, которое выполняется уже внутри фрейма после frameLocator.

## Файл 1 из 4. tests/frames/pages/frames_page.js

FramesPage хранит локаторы тренажера "iframe" и действия, которые выполняет пользователь.

- Объявите класс FramesPage. В constructor сохраните page и опишите элементы: heading, frame, frameHeading.
- Затем напишите методы open. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/frames/pages/frames_page.js)

## Файл 2 из 4. tests/frames/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertFrameContent.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertFrameContent. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/frames/helpers/assertions.js)

## Файл 3 из 4. tests/frames/helpers/functions_frames.js

Флоу проверки "XPath находит текст внутри iframe". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runFramesCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Проверить содержимое фрейма.

[Открыть готовый файл](../tests/frames/helpers/functions_frames.js)

## Файл 4 из 4. tests/frames/frames.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "XPath находит текст внутри iframe". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/frames/frames.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Внутри iframe виден заголовок "Первый фрейм".

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/frames/frames.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/frames/frames.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/frames/frames.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/frames/helpers/assertions.js замените toHaveText("Первый фрейм") на toHaveText("Другой фрейм"). Запустите спеку. XPath войдет в нужный iframe, но его заголовок не совпадет с ожиданием. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Создайте отдельный тест для iframe с id frame-two.
- Через frameLocator и XPath найдите h2 с id frame-text и проверьте "Второй фрейм".
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Фреймы". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
