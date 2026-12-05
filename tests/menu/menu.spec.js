import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runMenuCase } from "./helpers/functions_menu.js";
// В ./helpers/functions_menu.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Виджеты: меню", () => {
  // Playwright покажет "Виджеты: меню" как название группы в отчете.
  test("наведение открывает вложенный пункт Android", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runMenuCase(page, test);
    // Передаем page и test в functions_menu.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "наведение открывает вложенный пункт Android".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
