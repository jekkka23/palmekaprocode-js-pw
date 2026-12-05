import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runProgressBarCase } from "./helpers/functions_progress_bar.js";
// В ./helpers/functions_progress_bar.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Виджеты: прогресс-бар", () => {
  // Playwright покажет "Виджеты: прогресс-бар" как название группы в отчете.
  test("прогресс начинается и сбрасывается", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runProgressBarCase(page, test);
    // Передаем page и test в functions_progress_bar.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "прогресс начинается и сбрасывается".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
