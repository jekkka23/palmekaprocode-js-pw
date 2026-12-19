# 39. Взаимодействия: перетаскивание

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-draggable)

## Цель урока

Проверим изменение координат блока при движении мышью и ограничение движения верхним левым краем рабочей области.

- Переместить блок мышью
- Проверить границу перетаскивания

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/draggable под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/draggable/pages и tests/draggable/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 5 файлов.

1. [tests/draggable/pages/draggable_page.js](../tests/draggable/pages/draggable_page.js) - DraggablePage хранит XPath элементов тренажера и методы действий.
2. [tests/draggable/helpers/assertions.js](../tests/draggable/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/draggable/helpers/functions_draggable.js](../tests/draggable/helpers/functions_draggable.js) - Один флоу для теста "Переместить блок мышью".
4. [tests/draggable/helpers/functions_drag_boundary.js](../tests/draggable/helpers/functions_drag_boundary.js) - Один флоу для теста "Проверить границу перетаскивания".
5. [tests/draggable/draggable.spec.js](../tests/draggable/draggable.spec.js) - Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `boundingBox()` - Возвращает координаты и размеры элемента.
- `page.mouse.move()` - Перемещает курсор по координатам.
- `page.mouse.down() и up()` - Нажимают и отпускают левую кнопку мыши.

## Флоу автотеста по шагам

В спеке 2 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Переместить блок мышью

Функция `runMoveBoxCase()` в [tests/draggable/helpers/functions_draggable.js](../tests/draggable/helpers/functions_draggable.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Перетаскивание". Ожидаемый результат. Виден заголовок "Перетаскивание".
2. **Проверить начальные координаты.** Проверить координаты до движения. Ожидаемый результат. x: 24, y: 24.
3. **Переместить блок.** Переместить блок. Ожидаемый результат. x: 114, y: 79.

### Флоу 2. Проверить границу перетаскивания

Функция `runDragBoundaryCase()` в [tests/draggable/helpers/functions_drag_boundary.js](../tests/draggable/helpers/functions_drag_boundary.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Перетаскивание". Ожидаемый результат. Виден заголовок "Перетаскивание".
2. **Перетащить блок за верхний левый край.** Перетащить блок за верхний левый край. Ожидаемый результат. x: 0, y: 0.

## Файл 1 из 5. tests/draggable/pages/draggable_page.js

DraggablePage хранит XPath элементов тренажера и методы действий.

- Объявите класс DraggablePage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: moveBox(), moveToTopLeft().

[Открыть готовый файл](../tests/draggable/pages/draggable_page.js)

## Файл 2 из 5. tests/draggable/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertInitialPosition(), assertMovedPosition(), assertTopLeftPosition().

[Открыть готовый файл](../tests/draggable/helpers/assertions.js)

## Файл 3 из 5. tests/draggable/helpers/functions_draggable.js

Один флоу для теста "Переместить блок мышью".

- Подключите login, DraggablePage и ассерты этой проверки.
- Объявите функцию runMoveBoxCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Проверить начальные координаты.
- Шаг 3. Переместить блок.

[Открыть готовый файл](../tests/draggable/helpers/functions_draggable.js)

## Файл 4 из 5. tests/draggable/helpers/functions_drag_boundary.js

Один флоу для теста "Проверить границу перетаскивания".

- Подключите login, DraggablePage и ассерты этой проверки.
- Объявите функцию runDragBoundaryCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Перетащить блок за верхний левый край.

[Открыть готовый файл](../tests/draggable/helpers/functions_drag_boundary.js)

## Файл 5 из 5. tests/draggable/draggable.spec.js

Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Перетаскивание") объявите 2 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/draggable/draggable.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Переместить блок мышью. x: 114, y: 79.
- Проверить границу перетаскивания. x: 0, y: 0.

```text
2 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/draggable/draggable.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/draggable/draggable.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/draggable/draggable.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/draggable/helpers/assertions.js, в функции assertMovedPosition(), замените await expect(screen.position).toHaveText("x: 114, y: 79"); на await expect(screen.position).toHaveText("x: 115, y: 79");. Запустите всю спеку. Упадет тест "Переместить блок мышью". Итог - 1 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 2 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В runMoveBoxCase() передайте в moveBox() координаты 74, 54.
- В assertMovedPosition() ожидайте x: 74, y: 54. Оба теста должны пройти.

## Практика

Откройте тренажер "Перетаскивание". Повторите действия всех 2 тестов вручную и сравните результат с их ожидаемыми значениями.
