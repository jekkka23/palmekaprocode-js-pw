# 38. Взаимодействия: зона сброса

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-droppable)

## Цель урока

Проверим прием перетащенного элемента и сброс результата отдельной кнопкой.

- Перетащить элемент в зону сброса
- Сбросить результат перетаскивания

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/droppable под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/droppable/pages и tests/droppable/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 5 файлов.

1. [tests/droppable/pages/droppable_page.js](../tests/droppable/pages/droppable_page.js) - DroppablePage хранит XPath элементов тренажера и методы действий.
2. [tests/droppable/helpers/assertions.js](../tests/droppable/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/droppable/helpers/functions_droppable.js](../tests/droppable/helpers/functions_droppable.js) - Один флоу для теста "Перетащить элемент в зону сброса".
4. [tests/droppable/helpers/functions_reset_drop.js](../tests/droppable/helpers/functions_reset_drop.js) - Один флоу для теста "Сбросить результат перетаскивания".
5. [tests/droppable/droppable.spec.js](../tests/droppable/droppable.spec.js) - Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `dragTo()` - Перетаскивает исходный блок в целевую зону.
- `toHaveClass()` - Проверяет CSS-класс принятой или сброшенной зоны.

## Флоу автотеста по шагам

В спеке 2 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Перетащить элемент в зону сброса

Функция `runDropCase()` в [tests/droppable/helpers/functions_droppable.js](../tests/droppable/helpers/functions_droppable.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Зона сброса". Ожидаемый результат. Виден заголовок "Зона сброса".
2. **Перетащить элемент.** Перетащить элемент. Ожидаемый результат. Элемент принят.

### Флоу 2. Сбросить результат перетаскивания

Функция `runResetDropCase()` в [tests/droppable/helpers/functions_reset_drop.js](../tests/droppable/helpers/functions_reset_drop.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Зона сброса". Ожидаемый результат. Виден заголовок "Зона сброса".
2. **Перетащить элемент.** Перетащить элемент. Ожидаемый результат. Элемент принят.
3. **Нажать "Сбросить".** Нажать "Сбросить". Ожидаемый результат. Перетащите сюда.

## Файл 1 из 5. tests/droppable/pages/droppable_page.js

DroppablePage хранит XPath элементов тренажера и методы действий.

- Объявите класс DroppablePage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: dropSource(), resetDrop().

[Открыть готовый файл](../tests/droppable/pages/droppable_page.js)

## Файл 2 из 5. tests/droppable/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertDropAccepted(), assertDropReset().

[Открыть готовый файл](../tests/droppable/helpers/assertions.js)

## Файл 3 из 5. tests/droppable/helpers/functions_droppable.js

Один флоу для теста "Перетащить элемент в зону сброса".

- Подключите login, DroppablePage и ассерты этой проверки.
- Объявите функцию runDropCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Перетащить элемент.

[Открыть готовый файл](../tests/droppable/helpers/functions_droppable.js)

## Файл 4 из 5. tests/droppable/helpers/functions_reset_drop.js

Один флоу для теста "Сбросить результат перетаскивания".

- Подключите login, DroppablePage и ассерты этой проверки.
- Объявите функцию runResetDropCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Перетащить элемент.
- Шаг 3. Нажать "Сбросить".

[Открыть готовый файл](../tests/droppable/helpers/functions_reset_drop.js)

## Файл 5 из 5. tests/droppable/droppable.spec.js

Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Зона сброса") объявите 2 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/droppable/droppable.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Перетащить элемент в зону сброса. Элемент принят.
- Сбросить результат перетаскивания. Перетащите сюда.

```text
2 passed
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

- В tests/droppable/helpers/assertions.js, в функции assertDropReset(), замените await expect(screen.zone).toHaveText("Перетащите сюда"); на await expect(screen.zone).toHaveText("Другой текст");. Запустите всю спеку. Упадет тест "Сбросить результат перетаскивания". Итог - 1 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 2 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В тесте сброса после resetDrop() снова выполните dropSource().
- Вызовите assertDropAccepted(): зона должна снова принять элемент.

## Практика

Откройте тренажер "Зона сброса". Повторите действия всех 2 тестов вручную и сравните результат с их ожидаемыми значениями.
