# 36. Взаимодействия: выбор элементов

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/playwright-interactions)

## Цель урока

В разделе "Взаимодействия" пользователь меняет состояние элементов действиями мыши. При множественном выборе важно проверить и сами выбранные элементы, и список результата: одно без другого может скрыть ошибку интерфейса.

- Проверить, что выбранные элементы появляются в результате

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/selectable под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/selectable/pages и tests/selectable/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/selectable/pages/selectable_page.js](../tests/selectable/pages/selectable_page.js) - SelectablePage хранит локаторы тренажера "выбор элементов" и действия, которые выполняет пользователь.
2. [tests/selectable/helpers/assertions.js](../tests/selectable/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertEmptySelection, assertTwoSelected, assertThirdSelected.
3. [tests/selectable/helpers/functions_selectable.js](../tests/selectable/helpers/functions_selectable.js) - Флоу проверки "выбранные элементы появляются в результате". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/selectable/selectable.spec.js](../tests/selectable/selectable.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Сначала разберем слова

Флоу проверяет исходный выбор, затем отмечает два пункта и снимает один. Между шагами используется та же вкладка.

- **Множественный выбор**: состояние, в котором одновременно выбраны несколько пунктов.
- **aria-pressed**: атрибут кнопки: true означает выбранный пункт, false - обычный.
- **toHaveAttribute**: ассерт для значения атрибута; здесь он проверит aria-pressed.
- **toHaveText**: ассерт для точного текста результата, включая порядок чисел.

## Файл 1 из 4. tests/selectable/pages/selectable_page.js

SelectablePage хранит локаторы тренажера "выбор элементов" и действия, которые выполняет пользователь.

- Объявите класс SelectablePage. В constructor сохраните page и опишите элементы: heading, first, third, result.
- Затем напишите методы open, chooseFirstAndThird, removeFirst. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/selectable/pages/selectable_page.js)

## Файл 2 из 4. tests/selectable/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertEmptySelection, assertTwoSelected, assertThirdSelected.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertEmptySelection, assertTwoSelected, assertThirdSelected. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/selectable/helpers/assertions.js)

## Файл 3 из 4. tests/selectable/helpers/functions_selectable.js

Флоу проверки "выбранные элементы появляются в результате". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runSelectableCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Выбрать два элемента. Шаг 3. Снять первый элемент.

[Открыть готовый файл](../tests/selectable/helpers/functions_selectable.js)

## Файл 4 из 4. tests/selectable/selectable.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "выбранные элементы появляются в результате". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/selectable/selectable.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Сначала в результате нет выбранных пунктов. После двух кликов видны 1 и 3, после снятия первого остается 3.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/selectable/selectable.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/selectable/selectable.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/selectable/selectable.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/selectable/helpers/assertions.js замените toHaveText("3") на toHaveText("1, 3"). Запустите спеку. Повторный клик снял выбор первого пункта. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Выберите элементы 2, 4 и 6 в дополнительном тесте той же спеки.
- Проверьте у каждой кнопки aria-pressed=true и точный результат "2, 4, 6".
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите выбор 1 и 3 руками и снимите 1. Сравните список выбранных пунктов до и после второго действия.
