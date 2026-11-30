# 18. Элементы: загрузка и скачивание

[Открыть урок на сайте](https://palmekaprocode.ru/courses/qa-auto-javascript/lessons/ui-upload-download)

## Цель урока

Автотест загрузки должен передать файл в input, а автотест скачивания - дождаться события браузера и проверить имя файла. На тренажере сделаем оба действия без файла на диске.

- выбранный файл виден в форме
- скачивание предлагает имя файла

## Что подготовить

Продолжайте в корне palmekaprocode-js-pw. Из предыдущих уроков нужны playwright.config.js с проектом chromium и tests/helpers/login.js для входа.

Откройте https://palmekaprocode.ru/practice/upload-download под учебным аккаунтом. Сравните элементы экрана с XPath в первом файле. Создайте папки tests/upload-download/pages и tests/upload-download/helpers.

## Какие файлы понадобятся

Пишите файлы в указанном порядке.

В разборе 5 файлов.

1. [tests/upload-download/pages/upload_download_page.js](../tests/upload-download/pages/upload_download_page.js) - FilesPage хранит локаторы тренажера "загрузка и скачивание" и действия, которые выполняет пользователь.
2. [tests/upload-download/helpers/assertions.js](../tests/upload-download/helpers/assertions.js) - Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertUploadedFile, assertDownloadName.
3. [tests/upload-download/helpers/functions_upload_download.js](../tests/upload-download/helpers/functions_upload_download.js) - Флоу проверки "выбранный файл виден в форме". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
4. [tests/upload-download/helpers/functions_download.js](../tests/upload-download/helpers/functions_download.js) - Флоу проверки "скачивание предлагает имя файла". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.
5. [tests/upload-download/upload-download.spec.js](../tests/upload-download/upload-download.spec.js) - Одна спека для тренажера. В группе 2 независимых теста, у каждого свой вызов флоу.

## Новые термины

Вместо пути к чужому файлу передаем объект с name, mimeType и buffer. После выбора тренажер показывает имя. Для скачивания сначала создаем ожидание события download, затем нажимаем ссылку через XPath.

- **setInputFiles**: действие Playwright для передачи файла в input type=file.
- **Buffer**: данные файла в памяти без создания файла на диске.
- **download**: событие браузера, которое возникает при скачивании.
- **suggestedFilename**: имя файла, предложенное браузером для сохранения.

## Файл 1 из 5. tests/upload-download/pages/upload_download_page.js

FilesPage хранит локаторы тренажера "загрузка и скачивание" и действия, которые выполняет пользователь.

- Объявите класс FilesPage. В constructor сохраните page и опишите элементы: heading, upload, uploadedName, downloadLink.
- Затем напишите методы open, uploadFile, downloadFile. Все действия этого экрана будут доступны через один объект.

[Открыть готовый файл](../tests/upload-download/pages/upload_download_page.js)

## Файл 2 из 5. tests/upload-download/helpers/assertions.js

Ассерты тренажера. После действий флоу вызывает здесь проверки экрана и результата: assertPageOpen, assertUploadedFile, assertDownloadName.

- Подключите expect из @playwright/test.
- По порядку объявите функции assertPageOpen, assertUploadedFile, assertDownloadName. Параметры связывают наблюдаемый результат с данными конкретного флоу.

[Открыть готовый файл](../tests/upload-download/helpers/assertions.js)

## Файл 3 из 5. tests/upload-download/helpers/functions_upload_download.js

Флоу проверки "выбранный файл виден в форме". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runUploadCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Выбрать файл. Шаг 3. Сверить имя.

[Открыть готовый файл](../tests/upload-download/helpers/functions_upload_download.js)

## Файл 4 из 5. tests/upload-download/helpers/functions_download.js

Флоу проверки "скачивание предлагает имя файла". Он входит под учебным аккаунтом, открывает свою вкладку тренажера и выполняет шаги этого теста.

- Подключите зависимости готовых файлов. Объявите функцию runDownloadCase с двумя параметрами. Первый параметр, page, приходит из фикстуры Playwright. Второй, test, нужен для вызовов test.step.
- Запишите шаги по порядку: Шаг 1. Войти и открыть тренажер. Шаг 2. Скачать и проверить имя.

[Открыть готовый файл](../tests/upload-download/helpers/functions_download.js)

## Файл 5 из 5. tests/upload-download/upload-download.spec.js

Одна спека для тренажера. В группе 2 независимых теста, у каждого свой вызов флоу.

- Импортируйте test и функцию каждого флоу.
- Внутри test.describe объявите тесты: "выбранный файл виден в форме", "скачивание предлагает имя файла". В теле каждого вызовите соответствующий флоу с await.

[Открыть готовый файл](../tests/upload-download/upload-download.spec.js)

## Как запустить и что увидеть

Сначала выполните команду списка тестов. Затем запустите спеку. После успешных шагов терминал выведет названия проверок и общий результат.

- После выбора файла видно lesson.txt. При отдельном скачивании предложенное браузером имя - qa-test-file.txt.

```text
2 passed
```

## Команды для копирования

Выполняйте команды из корня palmekaprocode-js-pw.

**Посмотреть найденные тесты**

```bash
npx playwright test tests/upload-download/upload-download.spec.js --project=chromium --list
```

**Запустить спеку**

```bash
npx playwright test tests/upload-download/upload-download.spec.js --project=chromium --reporter=list
```

**Запустить последовательно в видимом браузере**

```bash
npx playwright test tests/upload-download/upload-download.spec.js --project=chromium --headed --workers=1 --reporter=list
```

**Запустить только первую проверку**

```bash
npx playwright test tests/upload-download/upload-download.spec.js --project=chromium --grep "выбранный файл виден в форме" --reporter=list
```

## Что поменять для проверки понимания

Перед запуском предскажите, какой ассерт перестанет проходить.

- В tests/upload-download/helpers/functions_download.js замените const expectedName = "qa-test-file.txt" на const expectedName = "other.txt". Запустите спеку. Браузер предложит исходное имя скачивания. Независимая загрузка файла пройдет. Итог - 1 passed и 1 failed.
- Верните исходную строку. Запустите первый тест по названию, затем всю спеку. Ожидайте 1 passed и 2 passed соответственно.

## Домашнее задание

Самостоятельно расширьте проверку тренажера.

- Создайте отдельный тест для файла photo.png с mimeType image/png и небольшим Buffer.
- Проверьте имя выбранного файла в uploaded-file-name.
- Локаторы и действия поместите в страницу, ожидания - в assertions.js. Для новой независимой проверки заведите собственный флоу и test в этой же спеке. Отдельный запуск по ее названию должен дать 1 passed.

## Практика

Повторите действие вручную на тренажере "Загрузка и скачивание". Сравните исходное состояние, действие и результат с шагами соответствующего флоу.
