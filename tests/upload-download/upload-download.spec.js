import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runUploadCase } from "./helpers/functions_upload_download.js";
// В ./helpers/functions_upload_download.js лежит флоу этого теста. Строки входа и проверок ищем там.
import { runDownloadCase } from "./helpers/functions_download.js";
// В ./helpers/functions_download.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Элементы: загрузка и скачивание", () => {
  // Playwright покажет "Элементы: загрузка и скачивание" как название группы в отчете.
  test("выбранный файл виден в форме", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runUploadCase(page, test);
    // Передаем page и test в functions_upload_download.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "выбранный файл виден в форме".

  test("скачивание предлагает имя файла", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runDownloadCase(page, test);
    // Передаем page и test в functions_download.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "скачивание предлагает имя файла".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
