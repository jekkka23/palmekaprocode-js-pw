# 35. Взаимодействия: сортировка

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-sortable)

## Цель урока

Проверим перетаскивание карточки и две кнопки изменения порядка: поднять и опустить.

- Перетащить первую карточку к третьей
- Поднять карточку кнопкой
- Опустить карточку кнопкой

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/sortable под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/sortable/pages и tests/sortable/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 6 файлов.

1. [tests/sortable/pages/sortable_page.js](../tests/sortable/pages/sortable_page.js) - SortablePage хранит XPath элементов тренажера и методы действий.
2. [tests/sortable/helpers/assertions.js](../tests/sortable/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/sortable/helpers/functions_sortable.js](../tests/sortable/helpers/functions_sortable.js) - Один флоу для теста "Перетащить первую карточку к третьей".
4. [tests/sortable/helpers/functions_raise_card.js](../tests/sortable/helpers/functions_raise_card.js) - Один флоу для теста "Поднять карточку кнопкой".
5. [tests/sortable/helpers/functions_lower_card.js](../tests/sortable/helpers/functions_lower_card.js) - Один флоу для теста "Опустить карточку кнопкой".
6. [tests/sortable/sortable.spec.js](../tests/sortable/sortable.spec.js) - Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `dragTo()` - Перетаскивает карточку к целевой карточке.
- `aria-label` - Позволяет найти кнопку конкретной карточки по ее подписи.
- `toHaveText([...])` - Сравнивает список карточек с ожидаемым порядком.

## Флоу автотеста по шагам

В спеке 3 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Перетащить первую карточку к третьей

Функция `runDragSortCase()` в [tests/sortable/helpers/functions_sortable.js](../tests/sortable/helpers/functions_sortable.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Сортировка". Ожидаемый результат. Виден заголовок "Сортировка".
2. **Перетащить Один к Три.** Перетащить Один к Три. Ожидаемый результат. Два - Три - Один - Четыре - Пять - Шесть.

### Флоу 2. Поднять карточку кнопкой

Функция `runRaiseCardCase()` в [tests/sortable/helpers/functions_raise_card.js](../tests/sortable/helpers/functions_raise_card.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Сортировка". Ожидаемый результат. Виден заголовок "Сортировка".
2. **Проверить границы.** Проверить недоступные кнопки у первой и последней карточек. Ожидаемый результат. Поднять первую и опустить последнюю нельзя.
3. **Поднять Два.** Поднять Два. Ожидаемый результат. Два - Один - Три - Четыре - Пять - Шесть.

### Флоу 3. Опустить карточку кнопкой

Функция `runLowerCardCase()` в [tests/sortable/helpers/functions_lower_card.js](../tests/sortable/helpers/functions_lower_card.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Сортировка". Ожидаемый результат. Виден заголовок "Сортировка".
2. **Опустить Один.** Опустить Один. Ожидаемый результат. Два - Один - Три - Четыре - Пять - Шесть.

## Файл 1 из 6. tests/sortable/pages/sortable_page.js

SortablePage хранит XPath элементов тренажера и методы действий.

- Объявите класс SortablePage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: moveFirstToThird(), raiseSecondCard(), lowerFirstCard().

[Открыть готовый файл](../tests/sortable/pages/sortable_page.js)

## Файл 2 из 6. tests/sortable/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertDraggedOrder(), assertSwappedOrder(), assertBoundaries().

[Открыть готовый файл](../tests/sortable/helpers/assertions.js)

## Файл 3 из 6. tests/sortable/helpers/functions_sortable.js

Один флоу для теста "Перетащить первую карточку к третьей".

- Подключите login, SortablePage и ассерты этой проверки.
- Объявите функцию runDragSortCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Перетащить Один к Три.

[Открыть готовый файл](../tests/sortable/helpers/functions_sortable.js)

## Файл 4 из 6. tests/sortable/helpers/functions_raise_card.js

Один флоу для теста "Поднять карточку кнопкой".

- Подключите login, SortablePage и ассерты этой проверки.
- Объявите функцию runRaiseCardCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Проверить границы.
- Шаг 3. Поднять Два.

[Открыть готовый файл](../tests/sortable/helpers/functions_raise_card.js)

## Файл 5 из 6. tests/sortable/helpers/functions_lower_card.js

Один флоу для теста "Опустить карточку кнопкой".

- Подключите login, SortablePage и ассерты этой проверки.
- Объявите функцию runLowerCardCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Опустить Один.

[Открыть готовый файл](../tests/sortable/helpers/functions_lower_card.js)

## Файл 6 из 6. tests/sortable/sortable.spec.js

Одна спека с 3 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Сортировка") объявите 3 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/sortable/sortable.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Перетащить первую карточку к третьей. Два - Три - Один - Четыре - Пять - Шесть.
- Поднять карточку кнопкой. Два - Один - Три - Четыре - Пять - Шесть.
- Опустить карточку кнопкой. Два - Один - Три - Четыре - Пять - Шесть.

```text
3 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/sortable/sortable.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/sortable/sortable.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/sortable/sortable.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/sortable/helpers/assertions.js, в функции assertDraggedOrder(), замените await expect(screen.result).toHaveText("Два - Три - Один - Четыре - Пять - Шесть"); на await expect(screen.result).toHaveText("Один - Два - Три - Четыре - Пять - Шесть");. Запустите всю спеку. Упадет тест "Перетащить первую карточку к третьей". Итог - 2 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 3 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В тесте перетаскивания поменяйте целевую карточку с Три на Два.
- Ожидайте assertSwappedOrder() после перетаскивания.

## Практика

Откройте тренажер "Сортировка". Повторите действия всех 3 тестов вручную и сравните результат с их ожидаемыми значениями.
