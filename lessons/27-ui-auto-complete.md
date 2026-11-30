# 27. Виджеты: автодополнение

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-auto-complete)

## Цель урока

Автодополнение должно предложить вариант по части слова и перенести выбранный цвет в список тегов. Проверим подсказку, итоговый тег и очищенное поле.

- Проверить, что подсказка добавляет цвет в теги

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/auto-complete под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/auto-complete/pages и tests/auto-complete/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/auto-complete/pages/auto_complete_page.js](../tests/auto-complete/pages/auto_complete_page.js) - AutoCompletePage хранит локаторы тренажера "автодополнение" и действия, которые выполняет пользователь.
2. [tests/auto-complete/helpers/assertions.js](../tests/auto-complete/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSelectedColor.
3. [tests/auto-complete/helpers/functions_auto_complete.js](../tests/auto-complete/helpers/functions_auto_complete.js) - Флоу проверки "подсказка добавляет цвет в теги". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/auto-complete/auto-complete.spec.js](../tests/auto-complete/auto-complete.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

Подсказка появляется только после ввода. Поэтому XPath ее кнопки готовим заранее, а Playwright дождется элемента при click(). После выбора проверяем тег и пустое поле.

- **Подсказка**: вариант, который появляется после ввода части значения.
- **Тег**: выбранное значение, оставшееся рядом с полем после клика.
- **text()**: функция XPath, которая выбирает непосредственный текст элемента.

## Файл 1 из 4. tests/auto-complete/pages/auto_complete_page.js

AutoCompletePage хранит локаторы тренажера "автодополнение" и действия, которые выполняет пользователь.

- Объявите класс AutoCompletePage. В constructor сохраните page и опишите элементы: heading, input, suggestion, tag.
- Затем напишите методы open, chooseColor. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/auto-complete/pages/auto_complete_page.js)

## Файл 2 из 4. tests/auto-complete/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSelectedColor.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertSelectedColor. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/auto-complete/helpers/assertions.js)

## Файл 3 из 4. tests/auto-complete/helpers/functions_auto_complete.js

Флоу проверки "подсказка добавляет цвет в теги". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runAutoCompleteCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Ввести начало названия и выбрать цвет. Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/auto-complete/helpers/functions_auto_complete.js)

## Файл 4 из 4. tests/auto-complete/auto-complete.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "подсказка добавляет цвет в теги". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/auto-complete/auto-complete.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- После выбора синего цвета на странице виден тег "Синий", поле ввода пусто.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/auto-complete/auto-complete.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/auto-complete/auto-complete.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/auto-complete/auto-complete.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/auto-complete/helpers/assertions.js замените expect(screen.input).toHaveValue("") на expect(screen.input).toHaveValue("Син"). Запустите спеку. После выбора цвета поле ввода очищается. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Напишите отдельный тест для цвета Зеленый: введите Зел и выберите подсказку по XPath.
- Проверьте тег Зеленый и пустое поле после выбора.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Автодополнение". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
