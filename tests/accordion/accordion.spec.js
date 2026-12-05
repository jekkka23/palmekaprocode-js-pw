import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runAccordionCase } from "./helpers/functions_accordion.js";
// В ./helpers/functions_accordion.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Виджеты: аккордеон", () => {
  // Playwright покажет "Виджеты: аккордеон" как название группы в отчете.
  test("аккордеон открывает и закрывает раздел", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runAccordionCase(page, test);
    // Передаем page и test в functions_accordion.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "аккордеон открывает и закрывает раздел".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
