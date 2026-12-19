# 37. Взаимодействия: изменение размера

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-resizable)

## Цель урока

Проверим ограниченный контейнером блок и свободный блок. Сравним размеры до и после перетаскивания уголка.

- Изменить размер ограниченного блока
- Изменить размер свободного блока

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/resizable под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/resizable/pages и tests/resizable/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 5 файлов.

1. [tests/resizable/pages/resizable_page.js](../tests/resizable/pages/resizable_page.js) - ResizablePage хранит XPath элементов тренажера и методы действий.
2. [tests/resizable/helpers/assertions.js](../tests/resizable/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/resizable/helpers/functions_resizable.js](../tests/resizable/helpers/functions_resizable.js) - Один флоу для теста "Изменить размер ограниченного блока".
4. [tests/resizable/helpers/functions_free_resize.js](../tests/resizable/helpers/functions_free_resize.js) - Один флоу для теста "Изменить размер свободного блока".
5. [tests/resizable/resizable.spec.js](../tests/resizable/resizable.spec.js) - Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `boundingBox()` - Возвращает x, y, ширину и высоту элемента.
- `page.mouse` - Управляет курсором: move перемещает, down удерживает кнопку, up отпускает ее.
- `toBeGreaterThan()` - Сравнивает размеры до и после движения.

## Флоу автотеста по шагам

В спеке 2 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Изменить размер ограниченного блока

Функция `runLimitedResizeCase()` в [tests/resizable/helpers/functions_resizable.js](../tests/resizable/helpers/functions_resizable.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Изменение размера". Ожидаемый результат. Виден заголовок "Изменение размера".
2. **Растянуть ограниченный блок.** Растянуть ограниченный блок. Ожидаемый результат. Высота выросла, блок не вышел за пределы контейнера.

### Флоу 2. Изменить размер свободного блока

Функция `runFreeResizeCase()` в [tests/resizable/helpers/functions_free_resize.js](../tests/resizable/helpers/functions_free_resize.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Изменение размера". Ожидаемый результат. Виден заголовок "Изменение размера".
2. **Растянуть свободный блок.** Растянуть свободный блок. Ожидаемый результат. Ширина и высота выросли.

## Файл 1 из 5. tests/resizable/pages/resizable_page.js

ResizablePage хранит XPath элементов тренажера и методы действий.

- Объявите класс ResizablePage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: resizeLimited(), resizeFree().

[Открыть готовый файл](../tests/resizable/pages/resizable_page.js)

## Файл 2 из 5. tests/resizable/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertLimitedSize(), assertFreeSize().

[Открыть готовый файл](../tests/resizable/helpers/assertions.js)

## Файл 3 из 5. tests/resizable/helpers/functions_resizable.js

Один флоу для теста "Изменить размер ограниченного блока".

- Подключите login, ResizablePage и ассерты этой проверки.
- Объявите функцию runLimitedResizeCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Растянуть ограниченный блок.

[Открыть готовый файл](../tests/resizable/helpers/functions_resizable.js)

## Файл 4 из 5. tests/resizable/helpers/functions_free_resize.js

Один флоу для теста "Изменить размер свободного блока".

- Подключите login, ResizablePage и ассерты этой проверки.
- Объявите функцию runFreeResizeCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Растянуть свободный блок.

[Открыть готовый файл](../tests/resizable/helpers/functions_free_resize.js)

## Файл 5 из 5. tests/resizable/resizable.spec.js

Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Изменение размера") объявите 2 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/resizable/resizable.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Изменить размер ограниченного блока. Высота выросла, блок не вышел за пределы контейнера.
- Изменить размер свободного блока. Ширина и высота выросли.

```text
2 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/resizable/resizable.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/resizable/resizable.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/resizable/resizable.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/resizable/helpers/assertions.js, в функции assertFreeSize(), замените expect(screen.after.width).toBeGreaterThan(screen.before.width); на expect(screen.after.width).toBeLessThan(screen.before.width);. Запустите всю спеку. Упадет тест "Изменить размер свободного блока". Итог - 1 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 2 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В resizeFree() увеличьте расстояние движения курсора по горизонтали с 75 до 100 пикселей.
- Запустите оба теста. Свободный блок по-прежнему должен увеличиться.

## Практика

Откройте тренажер "Изменение размера". Повторите действия всех 2 тестов вручную и сравните результат с их ожидаемыми значениями.
