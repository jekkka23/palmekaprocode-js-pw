# 25. Окна и уведомления: модальное окно

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/playwright-windows)

## Цель урока

После отправки формы приложение часто открывает окно с подтверждением. Тест должен увидеть именно нужное окно, проверить его текст, закрыть и убедиться, что оно исчезло.

- Проверить, что маленькое окно открывается и закрывается

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/modal-dialogs под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/modal-dialogs/pages и tests/modal-dialogs/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/modal-dialogs/pages/modal_dialogs_page.js](../tests/modal-dialogs/pages/modal_dialogs_page.js) - ModalDialogsPage хранит локаторы тренажера "модальное окно" и действия, которые выполняет пользователь.
2. [tests/modal-dialogs/helpers/assertions.js](../tests/modal-dialogs/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSmallDialog, assertDialogClosed.
3. [tests/modal-dialogs/helpers/functions_modal_dialogs.js](../tests/modal-dialogs/helpers/functions_modal_dialogs.js) - Флоу проверки "маленькое окно открывается и закрывается". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/modal-dialogs/modal-dialogs.spec.js](../tests/modal-dialogs/modal-dialogs.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

## Сначала разберем слова

На странице есть кнопки для маленького и большого окна. Тест выбирает маленькое, проверяет его текст и закрывает. Проверка кнопки без состояния окна не показала бы, открылось ли оно вообще.

- **Модальное окно**: блок поверх страницы, который требует внимания до возврата к основному экрану.
- **dialog**: роль модального окна. В XPath условие [@role='dialog'] отличает его от подложки.
- **Область поиска**: часть страницы, внутри которой ищем элемент. Кнопку закрытия ищем внутри нужного dialog.
- **toBeHidden**: ассерт, который ждет исчезновения элемента после действия.

## Файл 1 из 4. tests/modal-dialogs/pages/modal_dialogs_page.js

ModalDialogsPage хранит локаторы тренажера "модальное окно" и действия, которые выполняет пользователь.

- Объявите класс ModalDialogsPage. В constructor сохраните page и опишите элементы: heading, openSmallButton, smallDialog.
- Затем напишите методы open, showSmall, closeSmall. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/modal-dialogs/pages/modal_dialogs_page.js)

## Файл 2 из 4. tests/modal-dialogs/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertSmallDialog, assertDialogClosed.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertSmallDialog, assertDialogClosed. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/modal-dialogs/helpers/assertions.js)

## Файл 3 из 4. tests/modal-dialogs/helpers/functions_modal_dialogs.js

Флоу проверки "маленькое окно открывается и закрывается". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runModalCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Проверить маленькое окно. Шаг 3. Закрыть маленькое окно.

[Открыть готовый файл](../tests/modal-dialogs/helpers/functions_modal_dialogs.js)

## Файл 4 из 4. tests/modal-dialogs/modal-dialogs.spec.js

Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "маленькое окно открывается и закрывается". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/modal-dialogs/modal-dialogs.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Маленький диалог открывается с текстом о проверке открытия и закрытия. После нажатия кнопки закрытия он скрыт.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/modal-dialogs/modal-dialogs.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/modal-dialogs/modal-dialogs.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/modal-dialogs/modal-dialogs.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/modal-dialogs/helpers/assertions.js замените expect(modal.smallDialog).toBeHidden() на expect(modal.smallDialog).toBeVisible(). Запустите спеку. После закрытия диалог скрыт, и ожидание видимости завершится ошибкой. Итог - 1 failed.
- Верните исходную строку. Запустите спеку еще раз. Действие и проверка снова согласованы, итог - 1 passed.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Создайте новые локаторы для кнопки "Большое окно" и dialog с заголовком "Большое модальное окно".
- Откройте большое окно и проверьте фразу "В этом окне больше текста".
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Проверьте открытие и закрытие обоих модальных окон вручную. Сравните, какие действия и проверки из примера подходят для большого окна.
