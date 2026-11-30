# 26. Виджеты: аккордеон

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/playwright-widgets)

## Цель урока

У виджета есть начальное состояние и переход после действия. Если тест проверяет только клик, он не замечает, открылся ли нужный раздел и появился ли его текст.

- Проверить, что аккордеон открывает и закрывает раздел

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/accordion под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/accordion/pages и tests/accordion/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/accordion/pages/accordion_page.js](../tests/accordion/pages/accordion_page.js) - AccordionPage хранит локаторы тренажера "аккордеон" и действия, которые выполняет пользователь.
2. [tests/accordion/helpers/assertions.js](../tests/accordion/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertInitiallyClosed, assertExpanded, assertCollapsed.
3. [tests/accordion/helpers/functions_accordion.js](../tests/accordion/helpers/functions_accordion.js) - Флоу проверки "аккордеон открывает и закрывает раздел". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/accordion/accordion.spec.js](../tests/accordion/accordion.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Сначала разберем слова

У аккордеона есть кнопка #accordion-automation и панель #accordion-panel-automation. Проверяем обе части: атрибут кнопки говорит о состоянии, текст панели подтверждает, что открылось нужное содержимое.

- **Виджет**: элемент страницы с состоянием, которое меняется после действия. Аккордеон хранит открытый пункт.
- **aria-expanded**: атрибут кнопки: false означает закрытый раздел, true - открытый.
- **toHaveAttribute**: ассерт, который ждет указанное значение атрибута.
- **toBeHidden**: ассерт, который ждет скрытия или удаления панели из страницы.

## Файл 1 из 4. tests/accordion/pages/accordion_page.js

AccordionPage хранит локаторы тренажера "аккордеон" и действия, которые выполняет пользователь.

- Объявите класс AccordionPage. В constructor сохраните page и опишите элементы: heading, button, panel.
- Затем напишите методы open, toggleAutomation. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/accordion/pages/accordion_page.js)

## Файл 2 из 4. tests/accordion/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertInitiallyClosed, assertExpanded, assertCollapsed.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertInitiallyClosed, assertExpanded, assertCollapsed. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/accordion/helpers/assertions.js)

## Файл 3 из 4. tests/accordion/helpers/functions_accordion.js

Флоу проверки "аккордеон открывает и закрывает раздел". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runAccordionCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Раскрыть раздел. Шаг 3. Закрыть раздел.

[Открыть готовый файл](../tests/accordion/helpers/functions_accordion.js)

## Файл 4 из 4. tests/accordion/accordion.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "аккордеон открывает и закрывает раздел". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/accordion/accordion.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- aria-expanded меняется с false на true, в панели появляется текст об автоматизации. При повторном клике панель скрывается.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/accordion/accordion.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/accordion/accordion.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/accordion/accordion.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/accordion/helpers/assertions.js замените expect(accordion.panel).toBeHidden() на expect(accordion.panel).toBeVisible(). Запустите спеку. После повторного нажатия содержимое свернуто. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- На том же аккордеоне найдите второй доступный раздел.
- Добавьте для него локаторы и отдельный флоу. Проверьте изменение aria-expanded и видимость содержимого при повторном нажатии.
- Запустите только новый тест по названию. Итог - 1 passed.

## Практика

Откройте аккордеон руками и сравните закрытое, открытое и повторно закрытое состояния.
