# 37. Взаимодействия: изменение размера

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-resizable)

## Цель урока

Блок с resize: both должен менять размеры после перетаскивания правого нижнего угла. Снимем размеры до действия и сравним их с размерами после.

- Проверить, что свободный блок становится шире и выше

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/resizable под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/resizable/pages и tests/resizable/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/resizable/pages/resizable_page.js](../tests/resizable/pages/resizable_page.js) - ResizablePage хранит локаторы тренажера "изменение размера" и действия, которые выполняет пользователь.
2. [tests/resizable/helpers/assertions.js](../tests/resizable/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSizeIncreased.
3. [tests/resizable/helpers/functions_resizable.js](../tests/resizable/helpers/functions_resizable.js) - Флоу проверки "свободный блок становится шире и выше". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/resizable/resizable.spec.js](../tests/resizable/resizable.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Новые термины

XPath выбирает блок. После чтения boundingBox ведем мышь от его нижнего правого угла на 80 пикселей вправо и 50 вниз, затем сравниваем новые размеры.

- **boundingBox**: координаты и размеры элемента в окне браузера.
- **mouse.move**: перемещение указателя по координатам окна.
- **resize: both**: CSS-свойство, разрешающее менять ширину и высоту блока.

## Файл 1 из 4. tests/resizable/pages/resizable_page.js

ResizablePage хранит локаторы тренажера "изменение размера" и действия, которые выполняет пользователь.

- Объявите класс ResizablePage. В constructor сохраните page и опишите элементы: heading, box.
- Затем напишите методы open, resizeBox. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/resizable/pages/resizable_page.js)

## Файл 2 из 4. tests/resizable/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSizeIncreased.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertSizeIncreased. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/resizable/helpers/assertions.js)

## Файл 3 из 4. tests/resizable/helpers/functions_resizable.js

Флоу проверки "свободный блок становится шире и выше". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runResizableCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Потянуть за правый нижний угол. Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/resizable/helpers/functions_resizable.js)

## Файл 4 из 4. tests/resizable/resizable.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "свободный блок становится шире и выше". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/resizable/resizable.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- После перемещения ручки высота и ширина блока больше исходных значений.

```text
1 passed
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

- В tests/resizable/helpers/assertions.js замените toBeGreaterThan(screen.before.width) на toBeLessThan(screen.before.width). Запустите спеку. После растягивания ширина выросла. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Отдельным тестом найдите ограниченный блок resize-box через XPath.
- Перетащите его угол и проверьте, что размер увеличился, но блок остался внутри родительской границы.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Изменение размера". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
