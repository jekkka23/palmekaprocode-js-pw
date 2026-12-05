# 46. Как разбирать падение

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/failure-analysis)

## Цель урока

Ошибка, trace, скриншот и проверка гипотезы.

## Что подготовить

Проверьте tests/text-box/text-box.spec.js обычным запуском. Для диагностики переиспользуйте страницу текстовых полей и tests/helpers/login.js.

В playwright.config.js задан trace: "retain-on-failure". Запускайте только учебную спеку и откройте полученный trace до следующего прогона.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/text-box/pages/text_box_page.js](../tests/text-box/pages/text_box_page.js) - Готовая страница текстовых полей из предыдущего урока. Действия open и submit уже реализованы.
2. [tests/diagnostics/helpers/assertions.js](../tests/diagnostics/helpers/assertions.js) - Проверяет заголовок и ожидаемое имя в видимом результате.
3. [tests/diagnostics/helpers/functions_failure_demo.js](../tests/diagnostics/helpers/functions_failure_demo.js) - Вводит Ивана, а в учебном ожидании намеренно задает Марию. Ошибку разбираем на третьем шаге.
4. [tests/diagnostics/failure-demo.spec.js](../tests/diagnostics/failure-demo.spec.js) - Флаг RUN_FAILURE_DEMO включает одну намеренно падающую проверку.

## Сначала разберем слова

После UI, API и БД тестов важно научиться читать падение. Начните с первой ошибки и шага, на котором она возникла. Затем откройте trace и сравните ожидаемое состояние с тем, что реально было на странице или в ответе API.

- **Trace**: запись действий, DOM, сети и времени выполнения теста.
- **Скриншот**: показывает состояние страницы в конкретный момент, но не объясняет причину сам по себе.
- **Таймаут**: предельное время ожидания конкретного действия или проверки.
- **Нестабильный**: тест то проходит, то падает без изменения проверяемого поведения.

## Файл 1 из 4. tests/text-box/pages/text_box_page.js

Готовая страница текстовых полей из предыдущего урока. Действия open и submit уже реализованы.

- Объявите класс TextBoxPage. В constructor сохраните page и опишите элементы: heading, name, email, submitButton, result.
- Затем напишите методы open, submit. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/text-box/pages/text_box_page.js)

```js
export class TextBoxPage {
  // Этот класс используют флоу из functions_failure_demo.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Текстовые поля']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.name = page.locator("xpath=//input[@id='full-name']");
    // Поле имени получает аргумент name из functions_failure_demo.js.
    this.email = page.locator("xpath=//input[@id='user-email']");
    // Поле почты получает email из того же флоу.
    this.submitButton = page.locator("xpath=//button[@id='submit-text-box']");
    // Кнопка отправляет введенные значения и обновляет блок результата.
    this.result = page.locator("xpath=//div[@id='text-box-output']");
    // Блок результата читает assertDisplayedName() из diagnostics/helpers/assertions.js.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/text-box");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async submit(name, email) {
    // В functions_failure_demo.js этот метод отправляет полученные из флоу имя и почту.
    await this.name.fill(name);
    // Имя передает functions_failure_demo.js. В этом флоу вводится "Иван Петров".
    await this.email.fill(email);
    // Заполняем поле почтой из того же вызова submit().
    await this.submitButton.click();
    // Отправляем форму. В диагностическом ассерте отдельно сверим имя из результата.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
```

## Файл 2 из 4. tests/diagnostics/helpers/assertions.js

Проверяет заголовок и ожидаемое имя в видимом результате.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertFormOpen, assertDisplayedName. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/diagnostics/helpers/assertions.js)

## Файл 3 из 4. tests/diagnostics/helpers/functions_failure_demo.js

Вводит Ивана, а в учебном ожидании намеренно задает Марию. Ошибку разбираем на третьем шаге.

- Подключите зависимости готовых файлов. Объявите функцию diagnoseName с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Открыть текстовые поля. Шаг 2. Отправить имя и почту. Шаг 3. Проверить результат.

[Открыть готовый файл](../tests/diagnostics/helpers/functions_failure_demo.js)

## Файл 4 из 4. tests/diagnostics/failure-demo.spec.js

Флаг RUN_FAILURE_DEMO включает одну намеренно падающую проверку.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "учебное падение показывает неверное ожидаемое имя". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/diagnostics/failure-demo.spec.js)

## Как устроен запуск

На шаге 2 форма получает имя Иван Петров. На шаге 3 ассерт ждет Марию. Откройте шаг в trace, сравните ожидаемое значение с текстом результата на снимке страницы.

## Как запустить и что увидеть

Первый запуск исправной спеки даст 1 passed. Второй запуск с RUN_FAILURE_DEMO=1 специально завершится ошибкой. Откройте trace командой из урока.

```text
1 failed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw. Копируйте строку целиком, без текста пояснения.

**Обратите внимание.** Второй запуск намеренно завершится ошибкой. После него откройте сохраненный trace третьей командой.

**Убедиться, что исходный тест проходит**

```bash
npx playwright test tests/text-box/text-box.spec.js --project=chromium --reporter=list
```

**Получить учебное падение**

```bash
RUN_FAILURE_DEMO=1 npx playwright test tests/diagnostics/failure-demo.spec.js --project=chromium --reporter=list
```

**Открыть trace падения**

```bash
npx playwright show-trace "$(find test-results -name trace.zip -print -quit)"
```

## Что поменять для проверки понимания

Меняйте одно условие за раз и сверяйте результат в терминале.

- В functions_failure_demo.js замените const expectedName = "Мария" на const expectedName = name. Запустите с тем же флагом. Получите 1 passed.
- Верните намеренное расхождение и проверьте, что trace снова показывает шаг 3 и 1 failed.

## Домашнее задание

Разберите расхождение по trace.

- Назовите упавший шаг, фактическое и ожидаемое имя.
- Исправьте ожидание в своем флоу и приложите результат успешного прогона.

## Практика

Для динамического элемента сравните ожидание состояния с фиксированной паузой. Для формы проверьте, как trace показывает введенные данные и результат.
