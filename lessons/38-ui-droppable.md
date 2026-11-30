# 38. Взаимодействия: зона сброса

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-droppable)

## Цель урока

Зона сброса должна реагировать только после переноса источника. Проверим текст и класс целевой области после dragTo.

- Проверить, что зона принимает перетащенный элемент

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/droppable под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/droppable/pages и tests/droppable/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/droppable/pages/droppable_page.js](../tests/droppable/pages/droppable_page.js) - DroppablePage хранит локаторы тренажера "зона сброса" и действия, которые выполняет пользователь.
2. [tests/droppable/helpers/assertions.js](../tests/droppable/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertDropAccepted.
3. [tests/droppable/helpers/functions_droppable.js](../tests/droppable/helpers/functions_droppable.js) - Флоу проверки "зона принимает перетащенный элемент". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/droppable/droppable.spec.js](../tests/droppable/droppable.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

Источник записывает данные в dataTransfer; зона сравнивает их при drop и меняет текст и class. Тест сверяет оба видимых признака успешного сброса.

- **dataTransfer**: данные, которые браузер переносит вместе с HTML-элементом.
- **drop-zone**: область, которая получает событие drop.
- **toHaveClass**: проверка класса элемента после изменения состояния.

## Файл 1 из 4. tests/droppable/pages/droppable_page.js

DroppablePage хранит локаторы тренажера "зона сброса" и действия, которые выполняет пользователь.

- Объявите класс DroppablePage. В constructor сохраните page и опишите элементы: heading, source, zone.
- Затем напишите методы open, dropSource. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/droppable/pages/droppable_page.js)

## Файл 2 из 4. tests/droppable/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertDropAccepted.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertDropAccepted. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/droppable/helpers/assertions.js)

## Файл 3 из 4. tests/droppable/helpers/functions_droppable.js

Флоу проверки "зона принимает перетащенный элемент". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runDroppableCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Переместить элемент в зону сброса. Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/droppable/helpers/functions_droppable.js)

## Файл 4 из 4. tests/droppable/droppable.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "зона принимает перетащенный элемент". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/droppable/droppable.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- После сброса в зоне появляется "Элемент принят", у зоны есть класс dropped.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/droppable/droppable.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/droppable/droppable.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/droppable/droppable.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/droppable/helpers/assertions.js замените toHaveText("Элемент принят") на toHaveText("Перенос отменен"). Запустите спеку. Цель покажет успешный прием элемента. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Добавьте XPath кнопки reset-drop.
- После успешного переноса нажмите Сбросить и проверьте исходный текст зоны без класса dropped.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Зона сброса". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
