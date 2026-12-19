# 33. Виджеты: меню

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-menu)

## Цель урока

Проверим Главная и О школе, вложенные Веб-приложения, Android и iOS. Раскроем меню наведением и фокусом.

- Нажать "Главная"
- Нажать "О школе"
- Открыть Веб-приложения
- Открыть Android
- Открыть iOS с клавиатурным фокусом

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/menu под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/menu/pages и tests/menu/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 8 файлов.

1. [tests/menu/pages/menu_page.js](../tests/menu/pages/menu_page.js) - MenuPage хранит XPath элементов тренажера и методы действий.
2. [tests/menu/helpers/assertions.js](../tests/menu/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/menu/helpers/functions_menu.js](../tests/menu/helpers/functions_menu.js) - Один флоу для теста "Нажать "Главная"".
4. [tests/menu/helpers/functions_about_menu.js](../tests/menu/helpers/functions_about_menu.js) - Один флоу для теста "Нажать "О школе"".
5. [tests/menu/helpers/functions_web_menu.js](../tests/menu/helpers/functions_web_menu.js) - Один флоу для теста "Открыть Веб-приложения".
6. [tests/menu/helpers/functions_android_menu.js](../tests/menu/helpers/functions_android_menu.js) - Один флоу для теста "Открыть Android".
7. [tests/menu/helpers/functions_ios_menu.js](../tests/menu/helpers/functions_ios_menu.js) - Один флоу для теста "Открыть iOS с клавиатурным фокусом".
8. [tests/menu/menu.spec.js](../tests/menu/menu.spec.js) - Одна спека с 5 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `hover()` - Раскрывает вложенное меню наведением.
- `focus()` - Раскрывает меню, доступное при клавиатурном фокусе.
- `toHaveURL()` - Проверяет адрес после клика по ссылке.

## Флоу автотеста по шагам

В спеке 5 независимых тестов. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Нажать "Главная"

Функция `runHomeMenuCase()` в [tests/menu/helpers/functions_menu.js](../tests/menu/helpers/functions_menu.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Меню". Ожидаемый результат. Виден заголовок "Меню".
2. **Нажать "Главная".** Нажать "Главная". Ожидаемый результат. Адрес заканчивается #menu.

### Флоу 2. Нажать "О школе"

Функция `runAboutMenuCase()` в [tests/menu/helpers/functions_about_menu.js](../tests/menu/helpers/functions_about_menu.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Меню". Ожидаемый результат. Виден заголовок "Меню".
2. **Нажать "О школе".** Нажать "О школе". Ожидаемый результат. Адрес заканчивается #menu.

### Флоу 3. Открыть Веб-приложения

Функция `runWebMenuCase()` в [tests/menu/helpers/functions_web_menu.js](../tests/menu/helpers/functions_web_menu.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Меню". Ожидаемый результат. Виден заголовок "Меню".
2. **Навести на "Продукты".** Навести на "Продукты". Ожидаемый результат. Видны Веб-приложения и Мобильные приложения.
3. **Нажать "Веб-приложения".** Нажать "Веб-приложения". Ожидаемый результат. Адрес заканчивается #menu.

### Флоу 4. Открыть Android

Функция `runAndroidMenuCase()` в [tests/menu/helpers/functions_android_menu.js](../tests/menu/helpers/functions_android_menu.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Меню". Ожидаемый результат. Виден заголовок "Меню".
2. **Раскрыть "Мобильные приложения".** Раскрыть "Мобильные приложения". Ожидаемый результат. Видны Android и iOS.
3. **Нажать Android.** Нажать Android. Ожидаемый результат. Адрес заканчивается #menu.

### Флоу 5. Открыть iOS с клавиатурным фокусом

Функция `runIosMenuCase()` в [tests/menu/helpers/functions_ios_menu.js](../tests/menu/helpers/functions_ios_menu.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Меню". Ожидаемый результат. Виден заголовок "Меню".
2. **Сфокусировать "Продукты" и "Мобильные приложения".** Сфокусировать "Продукты" и "Мобильные приложения". Ожидаемый результат. Видны Android и iOS.
3. **Нажать iOS.** Нажать iOS. Ожидаемый результат. Адрес заканчивается #menu.

## Файл 1 из 8. tests/menu/pages/menu_page.js

MenuPage хранит XPath элементов тренажера и методы действий.

- Объявите класс MenuPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: openHome(), openAbout(), openProductsMenu(), openMobileMenu(), focusMobileMenu(), openWeb(), openAndroid(), openIos().

[Открыть готовый файл](../tests/menu/pages/menu_page.js)

## Файл 2 из 8. tests/menu/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertMenuDestination(), assertProductsMenu(), assertMobileMenu().

[Открыть готовый файл](../tests/menu/helpers/assertions.js)

## Файл 3 из 8. tests/menu/helpers/functions_menu.js

Один флоу для теста "Нажать "Главная"".

- Подключите login, MenuPage и ассерты этой проверки.
- Объявите функцию runHomeMenuCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Нажать "Главная".

[Открыть готовый файл](../tests/menu/helpers/functions_menu.js)

## Файл 4 из 8. tests/menu/helpers/functions_about_menu.js

Один флоу для теста "Нажать "О школе"".

- Подключите login, MenuPage и ассерты этой проверки.
- Объявите функцию runAboutMenuCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Нажать "О школе".

[Открыть готовый файл](../tests/menu/helpers/functions_about_menu.js)

## Файл 5 из 8. tests/menu/helpers/functions_web_menu.js

Один флоу для теста "Открыть Веб-приложения".

- Подключите login, MenuPage и ассерты этой проверки.
- Объявите функцию runWebMenuCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Навести на "Продукты".
- Шаг 3. Нажать "Веб-приложения".

[Открыть готовый файл](../tests/menu/helpers/functions_web_menu.js)

## Файл 6 из 8. tests/menu/helpers/functions_android_menu.js

Один флоу для теста "Открыть Android".

- Подключите login, MenuPage и ассерты этой проверки.
- Объявите функцию runAndroidMenuCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Раскрыть "Мобильные приложения".
- Шаг 3. Нажать Android.

[Открыть готовый файл](../tests/menu/helpers/functions_android_menu.js)

## Файл 7 из 8. tests/menu/helpers/functions_ios_menu.js

Один флоу для теста "Открыть iOS с клавиатурным фокусом".

- Подключите login, MenuPage и ассерты этой проверки.
- Объявите функцию runIosMenuCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Сфокусировать "Продукты" и "Мобильные приложения".
- Шаг 3. Нажать iOS.

[Открыть готовый файл](../tests/menu/helpers/functions_ios_menu.js)

## Файл 8 из 8. tests/menu/menu.spec.js

Одна спека с 5 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Меню") объявите 5 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/menu/menu.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Нажать "Главная". Адрес заканчивается #menu.
- Нажать "О школе". Адрес заканчивается #menu.
- Открыть Веб-приложения. Адрес заканчивается #menu.
- Открыть Android. Адрес заканчивается #menu.
- Открыть iOS с клавиатурным фокусом. Адрес заканчивается #menu.

```text
5 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/menu/menu.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/menu/menu.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/menu/menu.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/menu/helpers/assertions.js, в функции assertProductsMenu(), замените await expect(screen.web).toHaveText("Веб-приложения"); на await expect(screen.web).toHaveText("Другой пункт");. Запустите всю спеку. Упадет тест "Открыть Веб-приложения". Итог - 4 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 5 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В runAndroidMenuCase() используйте focusMobileMenu() вместо openMobileMenu().
- Убедитесь, что меню открывается и с помощью фокуса.

## Практика

Откройте тренажер "Меню". Повторите действия всех 5 тестов вручную и сравните результат с их ожидаемыми значениями.
