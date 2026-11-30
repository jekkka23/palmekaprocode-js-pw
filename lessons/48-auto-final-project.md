# 48. Итоговый проект на полигоне

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/auto-final-project)

## Цель урока

Соберите в одном запуске анкету ученика, аккордеон, REST API и чтение SQL. Каждый тест имеет свою точку запуска и объясняет сбой именем шага.

## Что подготовить

Понадобятся рабочие примеры из уроков анкеты, аккордеона, REST и SELECT. Проверьте вход под учебным аккаунтом и возьмите его личный Bearer-токен в тренажере /practice/book-api.

## Какие файлы понадобятся

Все файлы уже созданы в предыдущих уроках или поставляются в репе. Пройдите по списку и проверьте зависимости четырех спек перед совместным запуском.

В разборе 20 файлов.

1. [package.json](../package.json) - Команда test:showcase запускает все четыре спеки итогового набора.
2. [playwright.config.js](../playwright.config.js) - Задает baseURL, проект chromium и сохранение trace при ошибке.
3. [tests/helpers/login.js](../tests/helpers/login.js) - Общий вход под учебным аккаунтом. Его вызывают UI- и SQL-флоу.
4. [tests/practice-form/pages/practice_form_page.js](../tests/practice-form/pages/practice_form_page.js) - PracticeFormPage хранит локаторы тренажера "анкета ученика" и действия, которые выполняет пользователь.
5. [tests/practice-form/helpers/assertions.js](../tests/practice-form/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertFormOpen, assertSubmission.
6. [tests/practice-form/helpers/functions_practice_form.js](../tests/practice-form/helpers/functions_practice_form.js) - Флоу проверки "форма показывает отправленные данные ученика". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
7. [tests/practice-form/practice-form.spec.js](../tests/practice-form/practice-form.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.
8. [tests/accordion/pages/accordion_page.js](../tests/accordion/pages/accordion_page.js) - AccordionPage хранит локаторы тренажера "аккордеон" и действия, которые выполняет пользователь.
9. [tests/accordion/helpers/assertions.js](../tests/accordion/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertInitiallyClosed, assertExpanded, assertCollapsed.
10. [tests/accordion/helpers/functions_accordion.js](../tests/accordion/helpers/functions_accordion.js) - Флоу проверки "аккордеон открывает и закрывает раздел". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
11. [tests/accordion/accordion.spec.js](../tests/accordion/accordion.spec.js) - Одна спека для тренажера. В группе 1 тест с одним вызовом флоу.
12. [tests/api/client/customers.js](../tests/api/client/customers.js) - HTTP-клиент. Отправляет GET с фильтром и заголовком Bearer, возвращает респонс для проверки.
13. [tests/api/helpers/assertions.js](../tests/api/helpers/assertions.js) - Проверяет наличие токена, статус 200 и поле active каждого элемента непустого списка.
14. [tests/api/helpers/functions_customers.js](../tests/api/helpers/functions_customers.js) - Задает фильтр active, читает личный токен из окружения и проверяет список клиентов.
15. [tests/api/customers.spec.js](../tests/api/customers.spec.js) - Регистрирует одну проверку API с фикстурой request. Вкладка браузера ей не требуется.
16. [tests/database/client/sql.js](../tests/database/client/sql.js) - SQL-клиент. Отправляет текст запроса и идентификатор упражнения в сессии текущей вкладки.
17. [tests/database/helpers/assertions.js](../tests/database/helpers/assertions.js) - Общие проверки SQL. Сверяем статус, столбцы, непустой массив и оценку задания. Для списка покупателей отдельно проверяем целые id.
18. [tests/database/helpers/functions_customers_sql.js](../tests/database/helpers/functions_customers_sql.js) - Хранит SQL для выборки покупателей, входит в аккаунт и передает результат в ассерты.
19. [tests/database/customers-sql.spec.js](../tests/database/customers-sql.spec.js) - Один test вызывает флоу выборки покупателей.
20. [examples/github/playwright.yml](../examples/github/playwright.yml) - Образец GitHub Actions. Устанавливает зависимости и запускает те же четыре спеки на чистой машине.

## Сначала разберем слова

Итог курса - небольшой, но законченный проект на вашем тренировочном поле. Он связывает JavaScript, Playwright, архитектуру spec/pages/helpers, UI, API, БД и GitHub в один понятный рабочий цикл.

- **Набор тестов**: объединяет независимые проверки одного учебного проекта.
- **Покрытие**: показывает, какие флоу проверены, а какие еще остаются ручными.
- **Регресс**: повторяет важные проверки после изменений.
- **Доказательный результат**: содержит конкретные ассерты и понятные шаги, а не только зеленый статус.

## Соберите набор в порядке зависимостей

Сначала проверьте общий вход и конфиг. Для UI откройте страницу, затем assertions.js, флоу и спеку. Для REST и SQL начните с клиента, затем проверьте ассерты и флоу. Наконец сопоставьте четыре пути спек в package.json и YAML.

- tests/practice-form/practice-form.spec.js
- tests/accordion/accordion.spec.js
- tests/api/customers.spec.js
- tests/database/customers-sql.spec.js

## Как запустить и что увидеть

Введите токен из тренажера. Запустите набор полной командой или командой npm run test:showcase. Вход для UI и БД выполняет соответствующий флоу, REST передает Bearer-токен. Пример INSERT очищает личную базу и запускается отдельно от итогового набора.

```text
4 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw. Копируйте строку целиком, без текста пояснения.

**Обратите внимание.** Для API-теста нужен токен из /practice/book-api от того же аккаунта. После первой команды вставьте токен и нажмите Enter.

**Вставьте свой API-токен после запуска этой команды и нажмите Enter**

```bash
read -rs TRAINING_API_TOKEN && export TRAINING_API_TOKEN
```

**Запустить четыре проверки**

```bash
npx playwright test tests/practice-form/practice-form.spec.js tests/accordion/accordion.spec.js tests/api/customers.spec.js tests/database/customers-sql.spec.js --project=chromium --reporter=list
```

**Та же проверка короткой командой репы**

```bash
npm run test:showcase
```

## Что поменять для проверки понимания

Сравните фильтр названия с выбором файлов.

- Запустите только спеку учебной формы. Ожидайте один тест и 1 passed.
- Верните в команду аккордеон, REST и SELECT. Ожидайте четыре независимых результата, 4 passed. Если один упал, откройте первый красный шаг его флоу.

## Домашнее задание

Сдайте репозиторий и короткое объяснение решений.

- Покажите четыре независимые проверки
- Объясните один пример test.step
- Покажите, где лежат локаторы
- Разберите одно реальное падение по trace
- Приложите ссылку на Pull Request и результат GitHub Actions

## Практика

Итоговые проверки выполняются именно на этих четырех разделах тренировочного поля.
