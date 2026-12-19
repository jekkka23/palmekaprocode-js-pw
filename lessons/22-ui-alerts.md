# 22. Уведомления: alert, confirm и prompt

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-alerts)

## Цель урока

Научимся открывать обычный и отложенный alert, подтверждать и отменять confirm, вводить текст и отменять prompt.

- Показать alert
- Alert через 5 секунд
- Показать confirm и нажать OK
- Показать confirm и нажать Отмена
- Показать prompt и ввести имя
- Показать prompt и нажать Отмена

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/alerts под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/alerts/pages и tests/alerts/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 9 файлов.

1. [tests/alerts/pages/alerts_page.js](../tests/alerts/pages/alerts_page.js) - AlertsPage хранит XPath элементов тренажера и методы действий.
2. [tests/alerts/helpers/assertions.js](../tests/alerts/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/alerts/helpers/functions_alerts.js](../tests/alerts/helpers/functions_alerts.js) - Один флоу для теста "Показать alert".
4. [tests/alerts/helpers/functions_delayed_alert.js](../tests/alerts/helpers/functions_delayed_alert.js) - Один флоу для теста "Alert через 5 секунд".
5. [tests/alerts/helpers/functions_confirm_accept.js](../tests/alerts/helpers/functions_confirm_accept.js) - Один флоу для теста "Показать confirm и нажать OK".
6. [tests/alerts/helpers/functions_confirm_cancel.js](../tests/alerts/helpers/functions_confirm_cancel.js) - Один флоу для теста "Показать confirm и нажать Отмена".
7. [tests/alerts/helpers/functions_prompt_accept.js](../tests/alerts/helpers/functions_prompt_accept.js) - Один флоу для теста "Показать prompt и ввести имя".
8. [tests/alerts/helpers/functions_prompt_cancel.js](../tests/alerts/helpers/functions_prompt_cancel.js) - Один флоу для теста "Показать prompt и нажать Отмена".
9. [tests/alerts/alerts.spec.js](../tests/alerts/alerts.spec.js) - Одна спека с 6 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `dialog` - Браузерный диалог alert, confirm или prompt.
- `page.waitForEvent("dialog")` - Начинает ожидание диалога до клика. await после клика получает объект Dialog.
- `dialog.accept()` - Закрывает диалог кнопкой OK. Для prompt можно передать текст.
- `dialog.dismiss()` - Закрывает диалог кнопкой Отмена.
- `dialog.message()` - Возвращает текст диалога. type() возвращает тип, defaultValue() - начальное значение prompt.

## Флоу автотеста по шагам

В спеке 6 независимых тестов. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Показать alert

Функция `runAlertCase()` в [tests/alerts/helpers/functions_alerts.js](../tests/alerts/helpers/functions_alerts.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Уведомления". Ожидаемый результат. Виден заголовок "Уведомления".
2. **Показать alert.** Показать alert. Ожидаемый результат. Диалог alert с текстом "Обычное уведомление" обработан.
3. **Проверить результат.** Проверить тип, текст диалога и сообщение в тренажере. Ожидаемый результат. "Обычное уведомление закрыто".

### Флоу 2. Alert через 5 секунд

Функция `runDelayedAlertCase()` в [tests/alerts/helpers/functions_delayed_alert.js](../tests/alerts/helpers/functions_delayed_alert.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Уведомления". Ожидаемый результат. Виден заголовок "Уведомления".
2. **Alert через 5 секунд.** Alert через 5 секунд. Ожидаемый результат. Диалог alert с текстом "Прошло 5 секунд" обработан.
3. **Проверить результат.** Проверить тип, текст диалога и сообщение в тренажере. Ожидаемый результат. "Отложенное уведомление закрыто".

### Флоу 3. Показать confirm и нажать OK

Функция `runConfirmAcceptCase()` в [tests/alerts/helpers/functions_confirm_accept.js](../tests/alerts/helpers/functions_confirm_accept.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Уведомления". Ожидаемый результат. Виден заголовок "Уведомления".
2. **Показать confirm и нажать OK.** Показать confirm и нажать OK. Ожидаемый результат. Диалог confirm с текстом "Продолжить проверку?" обработан.
3. **Проверить результат.** Проверить тип, текст диалога и сообщение в тренажере. Ожидаемый результат. "Нажата кнопка ОК".

### Флоу 4. Показать confirm и нажать Отмена

Функция `runConfirmCancelCase()` в [tests/alerts/helpers/functions_confirm_cancel.js](../tests/alerts/helpers/functions_confirm_cancel.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Уведомления". Ожидаемый результат. Виден заголовок "Уведомления".
2. **Показать confirm и нажать Отмена.** Показать confirm и нажать Отмена. Ожидаемый результат. Диалог confirm с текстом "Продолжить проверку?" обработан.
3. **Проверить результат.** Проверить тип, текст диалога и сообщение в тренажере. Ожидаемый результат. "Нажата кнопка Отмена".

### Флоу 5. Показать prompt и ввести имя

Функция `runPromptAcceptCase()` в [tests/alerts/helpers/functions_prompt_accept.js](../tests/alerts/helpers/functions_prompt_accept.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Уведомления". Ожидаемый результат. Виден заголовок "Уведомления".
2. **Показать prompt и ввести имя.** Показать prompt и ввести имя. Ожидаемый результат. Диалог prompt с текстом "Введите имя для отчета" обработан.
3. **Проверить результат.** Проверить тип, текст диалога и сообщение в тренажере. Ожидаемый результат. "Введено: Мария".

### Флоу 6. Показать prompt и нажать Отмена

Функция `runPromptCancelCase()` в [tests/alerts/helpers/functions_prompt_cancel.js](../tests/alerts/helpers/functions_prompt_cancel.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Уведомления". Ожидаемый результат. Виден заголовок "Уведомления".
2. **Показать prompt и нажать Отмена.** Показать prompt и нажать Отмена. Ожидаемый результат. Диалог prompt с текстом "Введите имя для отчета" обработан.
3. **Проверить результат.** Проверить тип, текст диалога и сообщение в тренажере. Ожидаемый результат. "Ввод отменен".

## Файл 1 из 9. tests/alerts/pages/alerts_page.js

AlertsPage хранит XPath элементов тренажера и методы действий.

- Объявите класс AlertsPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: acceptAlert(), acceptDelayedAlert(), acceptConfirm(), dismissConfirm(), acceptPrompt(), dismissPrompt().

[Открыть готовый файл](../tests/alerts/pages/alerts_page.js)

## Файл 2 из 9. tests/alerts/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertAlertResult(), assertDelayedAlertResult(), assertConfirmAcceptResult(), assertConfirmCancelResult(), assertPromptAcceptResult(), assertPromptCancelResult().

[Открыть готовый файл](../tests/alerts/helpers/assertions.js)

## Файл 3 из 9. tests/alerts/helpers/functions_alerts.js

Один флоу для теста "Показать alert".

- Подключите login, AlertsPage и ассерты этой проверки.
- Объявите функцию runAlertCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Показать alert.
- Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/alerts/helpers/functions_alerts.js)

## Файл 4 из 9. tests/alerts/helpers/functions_delayed_alert.js

Один флоу для теста "Alert через 5 секунд".

- Подключите login, AlertsPage и ассерты этой проверки.
- Объявите функцию runDelayedAlertCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Alert через 5 секунд.
- Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/alerts/helpers/functions_delayed_alert.js)

## Файл 5 из 9. tests/alerts/helpers/functions_confirm_accept.js

Один флоу для теста "Показать confirm и нажать OK".

- Подключите login, AlertsPage и ассерты этой проверки.
- Объявите функцию runConfirmAcceptCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Показать confirm и нажать OK.
- Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/alerts/helpers/functions_confirm_accept.js)

## Файл 6 из 9. tests/alerts/helpers/functions_confirm_cancel.js

Один флоу для теста "Показать confirm и нажать Отмена".

- Подключите login, AlertsPage и ассерты этой проверки.
- Объявите функцию runConfirmCancelCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Показать confirm и нажать Отмена.
- Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/alerts/helpers/functions_confirm_cancel.js)

## Файл 7 из 9. tests/alerts/helpers/functions_prompt_accept.js

Один флоу для теста "Показать prompt и ввести имя".

- Подключите login, AlertsPage и ассерты этой проверки.
- Объявите функцию runPromptAcceptCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Показать prompt и ввести имя.
- Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/alerts/helpers/functions_prompt_accept.js)

## Файл 8 из 9. tests/alerts/helpers/functions_prompt_cancel.js

Один флоу для теста "Показать prompt и нажать Отмена".

- Подключите login, AlertsPage и ассерты этой проверки.
- Объявите функцию runPromptCancelCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Показать prompt и нажать Отмена.
- Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/alerts/helpers/functions_prompt_cancel.js)

## Файл 9 из 9. tests/alerts/alerts.spec.js

Одна спека с 6 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Уведомления") объявите 6 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/alerts/alerts.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Показать alert. "Обычное уведомление закрыто".
- Alert через 5 секунд. "Отложенное уведомление закрыто".
- Показать confirm и нажать OK. "Нажата кнопка ОК".
- Показать confirm и нажать Отмена. "Нажата кнопка Отмена".
- Показать prompt и ввести имя. "Введено: Мария".
- Показать prompt и нажать Отмена. "Ввод отменен".

```text
6 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/alerts/alerts.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/alerts/alerts.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/alerts/alerts.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/alerts/helpers/assertions.js, в функции assertAlertResult(), замените Обычное уведомление закрыто на Другое уведомление закрыто. Запустите всю спеку. Упадет тест "Показать alert". Итог - 5 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 6 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В acceptPrompt() передайте другое имя, например "Ирина".
- В assertPromptAcceptResult() ожидайте "Введено: Ирина".
- Запустите все тесты: они должны пройти.

## Практика

Откройте тренажер "Уведомления". Повторите действия всех 6 тестов вручную и сравните результат с их ожидаемыми значениями.
