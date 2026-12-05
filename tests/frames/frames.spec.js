import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runFramesCase } from "./helpers/functions_frames.js";
// В ./helpers/functions_frames.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Окна и уведомления: iframe", () => {
  // Playwright покажет "Окна и уведомления: iframe" как название группы в отчете.
  test("XPath находит текст внутри iframe", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runFramesCase(page, test);
    // Передаем page и test в functions_frames.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "XPath находит текст внутри iframe".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
