# 25. Модальные окна: маленькое и большое

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/playwright-windows)

## Цель урока

Откроем маленькое и большое окно, проверим их заголовки и тексты, закроем окно кнопкой и крестиком.

- Маленькое окно открывается и закрывается
- Большое окно открывается и закрывается

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/modal-dialogs под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/modal-dialogs/pages и tests/modal-dialogs/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 5 файлов.

1. [tests/modal-dialogs/pages/modal_dialogs_page.js](../tests/modal-dialogs/pages/modal_dialogs_page.js) - ModalDialogsPage хранит XPath элементов тренажера и методы действий.
2. [tests/modal-dialogs/helpers/assertions.js](../tests/modal-dialogs/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/modal-dialogs/helpers/functions_modal_dialogs.js](../tests/modal-dialogs/helpers/functions_modal_dialogs.js) - Один флоу для теста "Маленькое окно открывается и закрывается".
4. [tests/modal-dialogs/helpers/functions_large_modal.js](../tests/modal-dialogs/helpers/functions_large_modal.js) - Один флоу для теста "Большое окно открывается и закрывается".
5. [tests/modal-dialogs/modal-dialogs.spec.js](../tests/modal-dialogs/modal-dialogs.spec.js) - Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `Модальное окно` - Блок основного документа с отдельной подложкой.
- `toBeVisible() и toBeHidden()` - Проверяют появление окна и исчезновение подложки после закрытия.

## Флоу автотеста по шагам

В спеке 2 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Маленькое окно открывается и закрывается

Функция `runSmallModalCase()` в [tests/modal-dialogs/helpers/functions_modal_dialogs.js](../tests/modal-dialogs/helpers/functions_modal_dialogs.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Модальные окна". Ожидаемый результат. Виден заголовок "Модальные окна".
2. **Открыть маленькое окно.** Открыть маленькое окно. Ожидаемый результат. Заголовок "Маленькое модальное окно" и текст "Короткий текст для проверки открытия и закрытия.".
3. **Закрыть маленькое окно.** Нажать кнопку "Закрыть". Ожидаемый результат. Окно и подложка исчезли.

### Флоу 2. Большое окно открывается и закрывается

Функция `runLargeModalCase()` в [tests/modal-dialogs/helpers/functions_large_modal.js](../tests/modal-dialogs/helpers/functions_large_modal.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Модальные окна". Ожидаемый результат. Виден заголовок "Модальные окна".
2. **Открыть большое окно.** Открыть большое окно. Ожидаемый результат. Заголовок "Большое модальное окно" и текст "В этом окне больше текста. Проверьте заголовок, содержимое, фокус, кнопку закрытия и исчезновение подложки после действия. Модалка остается читаемой на телефоне и не выходит за границы экрана.".
3. **Закрыть большое окно.** Нажать крестик. Ожидаемый результат. Окно и подложка исчезли.

## Файл 1 из 5. tests/modal-dialogs/pages/modal_dialogs_page.js

ModalDialogsPage хранит XPath элементов тренажера и методы действий.

- Объявите класс ModalDialogsPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: openSmall(), closeSmall(), openLarge(), closeLarge().

[Открыть готовый файл](../tests/modal-dialogs/pages/modal_dialogs_page.js)

## Файл 2 из 5. tests/modal-dialogs/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertSmallDialog(), assertSmallClosed(), assertLargeDialog(), assertLargeClosed().

[Открыть готовый файл](../tests/modal-dialogs/helpers/assertions.js)

## Файл 3 из 5. tests/modal-dialogs/helpers/functions_modal_dialogs.js

Один флоу для теста "Маленькое окно открывается и закрывается".

- Подключите login, ModalDialogsPage и ассерты этой проверки.
- Объявите функцию runSmallModalCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Открыть маленькое окно.
- Шаг 3. Закрыть маленькое окно.

[Открыть готовый файл](../tests/modal-dialogs/helpers/functions_modal_dialogs.js)

## Файл 4 из 5. tests/modal-dialogs/helpers/functions_large_modal.js

Один флоу для теста "Большое окно открывается и закрывается".

- Подключите login, ModalDialogsPage и ассерты этой проверки.
- Объявите функцию runLargeModalCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Открыть большое окно.
- Шаг 3. Закрыть большое окно.

[Открыть готовый файл](../tests/modal-dialogs/helpers/functions_large_modal.js)

## Файл 5 из 5. tests/modal-dialogs/modal-dialogs.spec.js

Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Модальные окна") объявите 2 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/modal-dialogs/modal-dialogs.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Маленькое окно открывается и закрывается. Окно и подложка исчезли.
- Большое окно открывается и закрывается. Окно и подложка исчезли.

```text
2 passed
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

- В tests/modal-dialogs/helpers/assertions.js, в функции assertSmallDialog(), замените Маленькое модальное окно на Другое модальное окно. Запустите всю спеку. Упадет тест "Маленькое окно открывается и закрывается". Итог - 1 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 2 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В largeClose замените XPath к крестику на XPath к кнопке с текстом "Закрыть".
- Запустите оба теста. Оба окна должны закрыться.

## Практика

Откройте тренажер "Модальные окна". Повторите действия всех 2 тестов вручную и сравните результат с их ожидаемыми значениями.
