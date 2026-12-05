import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runAutoCompleteCase } from "./helpers/functions_auto_complete.js";
// В ./helpers/functions_auto_complete.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Виджеты: автодополнение", () => {
  // Playwright покажет "Виджеты: автодополнение" как название группы в отчете.
  test("подсказка добавляет цвет в теги", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runAutoCompleteCase(page, test);
    // Передаем page и test в functions_auto_complete.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "подсказка добавляет цвет в теги".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
