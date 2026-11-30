# 43. Проверяем SELECT через JavaScript

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/database-js-read)

## Цель урока

Playwright отправляет SQL в личную базу и проверяет строки.

## Что подготовить

Убедитесь, что tests/helpers/login.js входит в аккаунт с доступом к https://palmekaprocode.ru/practice/sql-lab. Выполните запрос урока вручную в подходящем упражнении.

Создайте tests/database/client и tests/database/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 4 файла.

1. [tests/database/client/sql.js](../tests/database/client/sql.js) - SQL-клиент. Отправляет текст запроса и идентификатор упражнения в сессии текущей вкладки.
2. [tests/database/helpers/assertions.js](../tests/database/helpers/assertions.js) - Общие проверки SQL. Сверяем статус, столбцы, непустой массив и оценку задания. Для списка покупателей отдельно проверяем целые id.
3. [tests/database/helpers/functions_customers_sql.js](../tests/database/helpers/functions_customers_sql.js) - Хранит SQL для выборки покупателей, входит в аккаунт и передает результат в ассерты.
4. [tests/database/customers-sql.spec.js](../tests/database/customers-sql.spec.js) - Один test вызывает флоу выборки покупателей.

## Сначала разберем слова

После login флоу отправляет SQL через page.request. Сервер выполняет SELECT в личной учебной базе и возвращает столбцы, строки и оценку задания.

- **SQL-запрос**: текст команды к базе; здесь его выполняет учебный сервер через /api/practice/sql.
- **Результат SELECT**: ответ с columns (именами столбцов) и rows (массивом строк-объектов).
- **Session cookie**: подтверждает вход в SQL-песочницу. Bearer-токен REST API здесь не используется.
- **Проверка данных**: сравнивает не только HTTP-статус, но и столбцы, строки и правило задачи.

## Файл 1 из 4. tests/database/client/sql.js

SQL-клиент. Отправляет текст запроса и идентификатор упражнения в сессии текущей вкладки.

- Объявите executeSql. Получите контекст и аргументы от флоу, выполните HTTP-вызов и верните респонс.

[Открыть готовый файл](../tests/database/client/sql.js)

## Файл 2 из 4. tests/database/helpers/assertions.js

Общие проверки SQL. Сверяем статус, столбцы, непустой массив и оценку задания. Для списка покупателей отдельно проверяем целые id.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertSqlStatus, assertQueryResult, assertCustomerIds. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/database/helpers/assertions.js)

## Файл 3 из 4. tests/database/helpers/functions_customers_sql.js

Хранит SQL для выборки покупателей, входит в аккаунт и передает результат в ассерты.

- Подключите зависимости готовых файлов. Объявите функцию checkCustomers с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти в SQL-тренажер. Шаг 2. Выполнить запрос и проверить строки.

[Открыть готовый файл](../tests/database/helpers/functions_customers_sql.js)

## Файл 4 из 4. tests/database/customers-sql.spec.js

Один test вызывает флоу выборки покупателей.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "SQL показывает покупателей". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/database/customers-sql.spec.js)

## Как устроен запуск

Флоу входит в аккаунт, передает taskId и SQL в executeSql. Связанная с вкладкой page.request использует ту же сессию. Тренажер возвращает rows, columns и evaluation для этого задания.

## Как запустить и что увидеть

Запустите спеку из таблицы команд. Два столбца id и name, непустой список и целые id.

```text
1 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw. Копируйте строку целиком, без текста пояснения.

**Запустить тест этого урока**

```bash
npx playwright test tests/database/customers-sql.spec.js --project=chromium --reporter=list
```

## Что поменять для проверки понимания

Меняйте одно условие за раз и сверяйте результат в терминале.

- В файле флоу поменяйте ожидаемые columns с ["id", "name"] на ["name", "id"], сохранив SQL как есть. Проверка порядка столбцов даст 1 failed.
- Верните ["id", "name"]. Повторите запуск, итог - 1 passed.

## Домашнее задание

Добавьте еще одну проверку чтения БД.

- Возьмите задачу tables-orders
- Проверьте columns id и status
- Добавьте WHERE к запросу и объясните, почему проверка задачи может перестать проходить
- Отдельно проверьте ответ 401 без сессии

## Практика

Выполните тот же SELECT в редакторе SQL-песочницы и сравните таблицу на экране с rows в JSON-ответе автотеста.
