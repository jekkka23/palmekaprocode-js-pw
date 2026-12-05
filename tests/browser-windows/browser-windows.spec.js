import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runBrowserWindowsCase } from "./helpers/functions_browser_windows.js";
// В ./helpers/functions_browser_windows.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Окна и уведомления: новая вкладка", () => {
  // Playwright покажет "Окна и уведомления: новая вкладка" как название группы в отчете.
  test("кнопка открывает новую вкладку с текстом", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runBrowserWindowsCase(page, test);
    // Передаем page и test в functions_browser_windows.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "кнопка открывает новую вкладку с текстом".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
