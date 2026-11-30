# 24. Окна и уведомления: вложенные iframe

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-nested-frames)

## Цель урока

Вложенный iframe нельзя искать напрямую из основной страницы. Тест пройдет в родительский фрейм, затем в дочерний и проверит текст на втором уровне.

- Проверить, что xPath проходит в дочерний iframe

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/nested-frames под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/nested-frames/pages и tests/nested-frames/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/nested-frames/pages/nested_frames_page.js](../tests/nested-frames/pages/nested_frames_page.js) - NestedFramesPage хранит локаторы тренажера "вложенные iframe" и действия, которые выполняет пользователь.
2. [tests/nested-frames/helpers/assertions.js](../tests/nested-frames/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertChildFrameContent.
3. [tests/nested-frames/helpers/functions_nested_frames.js](../tests/nested-frames/helpers/functions_nested_frames.js) - Флоу проверки "XPath проходит в дочерний iframe". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/nested-frames/nested-frames.spec.js](../tests/nested-frames/nested-frames.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

Первый frameLocator выбирает parent-frame на основной странице, второй выбирает child-frame уже внутри родительского DOM. Только после этого XPath находит p в дочернем документе.

- **Вложенный iframe**: фрейм внутри другого фрейма; у каждого свой DOM.
- **Цепочка frameLocator**: последовательный переход через родительский и дочерний документы.
- **Контекст XPath**: текущий документ, в котором выполняется очередной поиск.

## Файл 1 из 4. tests/nested-frames/pages/nested_frames_page.js

NestedFramesPage хранит локаторы тренажера "вложенные iframe" и действия, которые выполняет пользователь.

- Объявите класс NestedFramesPage. В constructor сохраните page и опишите элементы: heading, parent, childText.
- Затем напишите методы open. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/nested-frames/pages/nested_frames_page.js)

## Файл 2 из 4. tests/nested-frames/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertChildFrameContent.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertChildFrameContent. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/nested-frames/helpers/assertions.js)

## Файл 3 из 4. tests/nested-frames/helpers/functions_nested_frames.js

Флоу проверки "XPath проходит в дочерний iframe". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runNestedFramesCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Проверить текст во вложенном фрейме.

[Открыть готовый файл](../tests/nested-frames/helpers/functions_nested_frames.js)

## Файл 4 из 4. tests/nested-frames/nested-frames.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "XPath проходит в дочерний iframe". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/nested-frames/nested-frames.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Во внутреннем iframe прочитаем текст "Дочерний фрейм".

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/nested-frames/nested-frames.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/nested-frames/nested-frames.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/nested-frames/nested-frames.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/nested-frames/helpers/assertions.js замените toHaveText("Дочерний фрейм") на toHaveText("Родительский фрейм"). Запустите спеку. Локатор по-прежнему читает документ дочернего фрейма. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Проверьте текст "Родительский фрейм" отдельно через один frameLocator и XPath к parent-frame-text.
- Оставьте отдельную проверку дочернего текста через два frameLocator.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Вложенные фреймы". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
