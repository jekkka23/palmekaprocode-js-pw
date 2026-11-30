# 19. Элементы: динамические свойства

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-dynamic-properties)

## Цель урока

Элементы могут стать доступными спустя несколько секунд. Тест должен ждать конкретное состояние, а не спать фиксированное время: проверим доступность одной кнопки и появление другой.

- Проверить, что кнопки становятся доступными без паузы

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/dynamic-properties под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/dynamic-properties/pages и tests/dynamic-properties/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/dynamic-properties/pages/dynamic_properties_page.js](../tests/dynamic-properties/pages/dynamic_properties_page.js) - DynamicPropertiesPage хранит локаторы тренажера "динамические свойства" и действия, которые выполняет пользователь.
2. [tests/dynamic-properties/helpers/assertions.js](../tests/dynamic-properties/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertDelayedProperties.
3. [tests/dynamic-properties/helpers/functions_dynamic_properties.js](../tests/dynamic-properties/helpers/functions_dynamic_properties.js) - Флоу проверки "кнопки становятся доступными без паузы". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/dynamic-properties/dynamic-properties.spec.js](../tests/dynamic-properties/dynamic-properties.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

Playwright повторяет ассерт, пока условие не выполнится или не истечет timeout. Для элемента, который появляется через 5 секунд, ставим запас 8 секунд. Код продолжит работу сразу после появления, без waitForTimeout.

- **toBeEnabled**: ассерт, который ждет доступного состояния кнопки.
- **toBeVisible**: ассерт, который ждет появления видимого элемента.
- **timeout**: верхняя граница ожидания, а не обязательная пауза.

## Файл 1 из 4. tests/dynamic-properties/pages/dynamic_properties_page.js

DynamicPropertiesPage хранит локаторы тренажера "динамические свойства" и действия, которые выполняет пользователь.

- Объявите класс DynamicPropertiesPage. В constructor сохраните page и опишите элементы: heading, enabled, visible.
- Затем напишите методы open, waitForButton. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/dynamic-properties/pages/dynamic_properties_page.js)

## Файл 2 из 4. tests/dynamic-properties/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertDelayedProperties.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertDelayedProperties. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/dynamic-properties/helpers/assertions.js)

## Файл 3 из 4. tests/dynamic-properties/helpers/functions_dynamic_properties.js

Флоу проверки "кнопки становятся доступными без паузы". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runDynamicPropertiesCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Дождаться кнопки на странице. Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/dynamic-properties/helpers/functions_dynamic_properties.js)

## Файл 4 из 4. tests/dynamic-properties/dynamic-properties.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "кнопки становятся доступными без паузы". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/dynamic-properties/dynamic-properties.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Первая кнопка становится доступна для нажатия, вторая появляется на странице. Проверки ждут оба изменения.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/dynamic-properties/dynamic-properties.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/dynamic-properties/dynamic-properties.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/dynamic-properties/dynamic-properties.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/dynamic-properties/helpers/assertions.js замените expect(screen.visible).toBeVisible({ timeout: 8000 }) на expect(screen.visible).toHaveText("Другая надпись"). Запустите спеку. Кнопка появится, но ее текст останется прежним. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Добавьте XPath для кнопки color-change.
- После изменения цвета проверьте ее точный class через toHaveAttribute("class", "button dynamic-color").
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Динамические свойства". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
