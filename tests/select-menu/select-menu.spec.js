import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runSelectMenuCase } from "./helpers/functions_select_menu.js";
// В ./helpers/functions_select_menu.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Виджеты: селекты", () => {
  // Playwright покажет "Виджеты: селекты" как название группы в отчете.
  test("селекты сохраняют одиночный и множественный выбор", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runSelectMenuCase(page, test);
    // Передаем page и test в functions_select_menu.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "селекты сохраняют одиночный и множественный выбор".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
