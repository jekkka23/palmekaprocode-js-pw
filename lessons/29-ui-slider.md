# 29. Виджеты: слайдер

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-slider)

## Цель урока

Проверим изменение значения слайдера клавишами и его границы от 0 до 100.

- Изменить значение слайдера
- Проверить границы слайдера

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/slider под учебным аккаунтом. Сравните интерфейс и XPath в первом файле. Создайте папки tests/slider/pages и tests/slider/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке. В каждом файле хелпера находится одна функция для отдельного теста.

В разборе 5 файлов.

1. [tests/slider/pages/slider_page.js](../tests/slider/pages/slider_page.js) - SliderPage хранит XPath элементов тренажера и методы действий.
2. [tests/slider/helpers/assertions.js](../tests/slider/helpers/assertions.js) - Здесь находятся ассерты заголовка тренажера и каждого результата.
3. [tests/slider/helpers/functions_slider.js](../tests/slider/helpers/functions_slider.js) - Один флоу для теста "Изменить значение слайдера".
4. [tests/slider/helpers/functions_slider_limits.js](../tests/slider/helpers/functions_slider_limits.js) - Один флоу для теста "Проверить границы слайдера".
5. [tests/slider/slider.spec.js](../tests/slider/slider.spec.js) - Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

## Термины урока

- `press()` - Нажимает клавишу на элементе. Home и End устанавливают границы; стрелки изменяют значение на шаг.
- `output` - Показывает текущее значение ползунка.

## Флоу автотеста по шагам

В спеке 2 независимых теста. Каждому тесту соответствует один флоу и один отдельный файл хелпера.

В конце каждого шага есть учебная пауза await page.waitForTimeout(3000). При запуске с --headed она дает три секунды, чтобы увидеть результат действия и проверки.

### Флоу 1. Изменить значение слайдера

Функция `runSliderStepCase()` в [tests/slider/helpers/functions_slider.js](../tests/slider/helpers/functions_slider.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Слайдер". Ожидаемый результат. Виден заголовок "Слайдер".
2. **Увеличить значение.** Перевести ползунок в начало и нажать ArrowRight. Ожидаемый результат. Значение 1.
3. **Уменьшить значение.** Нажать ArrowLeft. Ожидаемый результат. Значение 0.

### Флоу 2. Проверить границы слайдера

Функция `runSliderLimitsCase()` в [tests/slider/helpers/functions_slider_limits.js](../tests/slider/helpers/functions_slider_limits.js).

Есть учебный аккаунт с доступом к тренажерам. Каждый тест получает свою вкладку.

1. **Войти и открыть тренажер.** Войти и открыть тренажер "Слайдер". Ожидаемый результат. Виден заголовок "Слайдер".
2. **Проверить минимум.** Нажать Home и еще раз ArrowLeft. Ожидаемый результат. Значение остается 0.
3. **Проверить максимум.** Нажать End и еще раз ArrowRight. Ожидаемый результат. Значение остается 100.

## Файл 1 из 5. tests/slider/pages/slider_page.js

SliderPage хранит XPath элементов тренажера и методы действий.

- Объявите класс SliderPage. В constructor сохраните page, заголовок и XPath элементов.
- Напишите open() для перехода в тренажер.
- Опишите отдельные действия: setMinimum(), setMaximum(), increase(), decrease().

[Открыть готовый файл](../tests/slider/pages/slider_page.js)

## Файл 2 из 5. tests/slider/helpers/assertions.js

Здесь находятся ассерты заголовка тренажера и каждого результата.

- Подключите expect из @playwright/test.
- Напишите assertPageOpen() и проверки результатов: assertSliderValue(), assertMinimum(), assertMaximum().

[Открыть готовый файл](../tests/slider/helpers/assertions.js)

## Файл 3 из 5. tests/slider/helpers/functions_slider.js

Один флоу для теста "Изменить значение слайдера".

- Подключите login, SliderPage и ассерты этой проверки.
- Объявите функцию runSliderStepCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Увеличить значение.
- Шаг 3. Уменьшить значение.

[Открыть готовый файл](../tests/slider/helpers/functions_slider.js)

## Файл 4 из 5. tests/slider/helpers/functions_slider_limits.js

Один флоу для теста "Проверить границы слайдера".

- Подключите login, SliderPage и ассерты этой проверки.
- Объявите функцию runSliderLimitsCase(page, test). В начале войдите в аккаунт и откройте тренажер.
- Шаг 2. Проверить минимум.
- Шаг 3. Проверить максимум.

[Открыть готовый файл](../tests/slider/helpers/functions_slider_limits.js)

## Файл 5 из 5. tests/slider/slider.spec.js

Одна спека с 2 независимыми тестами, каждый вызывает функцию из своего файла.

- Импортируйте test и каждую функцию из отдельного файла хелпера.
- В test.describe("Слайдер") объявите 2 отдельных test(). В каждом вызовите только соответствующую функцию с await.

[Открыть готовый файл](../tests/slider/slider.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- Изменить значение слайдера. Значение 0.
- Проверить границы слайдера. Значение остается 100.

```text
2 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/slider/slider.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/slider/slider.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/slider/slider.spec.js --project=chromium --headed --workers=1 --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/slider/helpers/assertions.js, в функции assertMaximum(), замените await expect(screen.value).toHaveText("100"); на await expect(screen.value).toHaveText("101");. Запустите всю спеку. Упадет тест "Проверить границы слайдера". Итог - 1 passed, 1 failed.
- Верните исходное ожидание и запустите спеку снова. Итог - 2 passed.

## Домашнее задание

Самостоятельно расширьте одну из проверок.

- В runSliderStepCase() нажмите ArrowRight два раза и проверьте значение 2.
- После ArrowLeft ожидайте 1. Оба теста должны пройти.

## Практика

Откройте тренажер "Слайдер". Повторите действия всех 2 тестов вручную и сравните результат с их ожидаемыми значениями.
