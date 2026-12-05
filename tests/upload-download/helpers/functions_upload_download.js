import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { FilesPage } from "../pages/upload_download_page.js";
// В upload_download_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertPageOpen, assertUploadedFile } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertPageOpen, assertUploadedFile.

const file = { name: "lesson.txt", mimeType: "text/plain", buffer: Buffer.from("Учебный файл") };
// Готовим файл в памяти. name пойдет в ассерты, mimeType задает тип, buffer содержит байты файла.

export async function runUploadCase(page, test) {
  // Эту функцию вызывает upload-download.spec.js. Она получает вкладку page и test для именованных шагов.
  const screen = new FilesPage(page);
  // Создаем screen из вкладки теста. Конструктор FilesPage в upload_download_page.js добавляет локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await screen.open();
    // Метод open() из upload_download_page.js переводит эту же вкладку на тренажер. Затем проверим открытый
    // экран.
    await assertPageOpen(screen);
    // Передаем объект страницы в assertions.js. Там ждут заголовок через его heading.
    // Если он не появится, первый шаг остановится здесь.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог подтверждает, что вход выполнен и найден заголовок нужного тренажера.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Выбрать файл", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await screen.uploadFile(file);
    // Метод ищем в upload_download_page.js. Он передает файл из флоу в поле выбора.
    console.log("Шаг 2. Выбрать файл - выполнено");
    // Лог появится после завершения uploadFile(). Результат действия проверяет отдельный ассерт.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 3. Сверить имя", async () => {
    // Этот шаг берет состояние после предыдущих действий. Имя шага будет видно рядом с ошибкой проверки.
    await assertUploadedFile(screen, file);
    // В assertions.js эта функция сверяет подпись под полем с file.name из того же объекта, который передали в
    // uploadFile().
    // Если ассерт упадет, ошибку ищем внутри "Шаг 3. Сверить имя".
    console.log("Шаг 3. Сверить имя - выполнено");
    // Лог появится, когда assertUploadedFile() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в upload-download.spec.js.
