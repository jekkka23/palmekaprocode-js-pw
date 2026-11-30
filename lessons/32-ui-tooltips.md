# 32. Виджеты: подсказки

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-tooltips)

## Цель урока

Подсказка здесь рисуется CSS-псевдоэлементом и отсутствует как отдельный HTML-узел. Проверим наведение, текст в data-tip и видимость псевдоэлемента.

- Проверить, что наведение показывает подсказку кнопки

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/tooltips под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/tooltips/pages и tests/tooltips/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/tooltips/pages/tooltips_page.js](../tests/tooltips/pages/tooltips_page.js) - TooltipsPage хранит локаторы тренажера "подсказки" и действия, которые выполняет пользователь.
2. [tests/tooltips/helpers/assertions.js](../tests/tooltips/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertTooltipVisible.
3. [tests/tooltips/helpers/functions_tooltips.js](../tests/tooltips/helpers/functions_tooltips.js) - Флоу проверки "наведение показывает подсказку кнопки". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/tooltips/tooltips.spec.js](../tests/tooltips/tooltips.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

XPath выбирает настоящую кнопку и ее родительский span. После hover() читаем видимость ::after через браузерный стиль: самого псевдоэлемента в DOM нет.

- **data-tip**: HTML-атрибут с текстом подсказки.
- **::after**: CSS-псевдоэлемент, через который рисуется подсказка.
- **getComputedStyle**: браузерный способ прочитать итоговое CSS-свойство псевдоэлемента.

## Файл 1 из 4. tests/tooltips/pages/tooltips_page.js

TooltipsPage хранит локаторы тренажера "подсказки" и действия, которые выполняет пользователь.

- Объявите класс TooltipsPage. В constructor сохраните page и опишите элементы: heading, button, wrapper.
- Затем напишите методы open, hoverButton. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/tooltips/pages/tooltips_page.js)

## Файл 2 из 4. tests/tooltips/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertTooltipVisible.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertTooltipVisible. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/tooltips/helpers/assertions.js)

## Файл 3 из 4. tests/tooltips/helpers/functions_tooltips.js

Флоу проверки "наведение показывает подсказку кнопки". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runTooltipsCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Навести указатель на кнопку. Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/tooltips/helpers/functions_tooltips.js)

## Файл 4 из 4. tests/tooltips/tooltips.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "наведение показывает подсказку кнопки". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/tooltips/tooltips.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- После наведения data-tip содержит "Подсказка у кнопки", а вычисленная видимость псевдоэлемента ::after равна visible.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/tooltips/tooltips.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/tooltips/tooltips.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/tooltips/tooltips.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/tooltips/helpers/assertions.js замените toHaveAttribute("data-tip", "Подсказка у кнопки") на toHaveAttribute("data-tip", "Другая подсказка"). Запустите спеку. Наведение покажет исходную подпись элемента. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Отдельным тестом найдите input по id tooltip-input и span по значению data-tip="Подсказка у поля".
- Наведите курсор и проверьте data-tip со словами Подсказка у поля и видимость ::after.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Подсказки". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
