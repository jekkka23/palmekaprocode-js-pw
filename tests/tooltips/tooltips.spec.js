import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runTooltipsCase } from "./helpers/functions_tooltips.js";
// В ./helpers/functions_tooltips.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Виджеты: подсказки", () => {
  // Playwright покажет "Виджеты: подсказки" как название группы в отчете.
  test("наведение показывает подсказку кнопки", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runTooltipsCase(page, test);
    // Передаем page и test в functions_tooltips.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "наведение показывает подсказку кнопки".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
