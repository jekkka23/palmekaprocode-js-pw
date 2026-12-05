import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { checkOrders } from "./helpers/functions_orders_join.js";
// В ./helpers/functions_orders_join.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Учебная база данных", () => {
  // Playwright покажет "Учебная база данных" как название группы в отчете.
  test("JOIN связывает заказ с покупателем", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await checkOrders(page, test);
    // Передаем page и test в functions_orders_join.js. await ждет завершения шагов флоу.
    // Флоу выполняет JOIN. У строк результата проверяются порядок столбцов и ответ тренажера.
  });
  // Закрываем тест "JOIN связывает заказ с покупателем".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
