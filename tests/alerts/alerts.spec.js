import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runAlertsCase } from "./helpers/functions_alerts.js";
// В ./helpers/functions_alerts.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Окна и уведомления: alert", () => {
  // Playwright покажет "Окна и уведомления: alert" как название группы в отчете.
  test("alert закрывается и показывает результат", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runAlertsCase(page, test);
    // Передаем page и test в functions_alerts.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "alert закрывается и показывает результат".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
