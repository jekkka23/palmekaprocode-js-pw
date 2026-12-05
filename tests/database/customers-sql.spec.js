import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { checkCustomers } from "./helpers/functions_customers_sql.js";
// В ./helpers/functions_customers_sql.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Учебная база данных", () => {
  // Playwright покажет "Учебная база данных" как название группы в отчете.
  test("SQL показывает покупателей", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await checkCustomers(page, test);
    // Передаем page и test в functions_customers_sql.js. await ждет завершения шагов флоу.
    // Флоу входит в кабинет и проверяет ответ на SELECT через API SQL-тренажера.
  });
  // Закрываем тест "SQL показывает покупателей".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
