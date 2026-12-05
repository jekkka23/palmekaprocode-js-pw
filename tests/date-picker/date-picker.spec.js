import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runDatePickerCase } from "./helpers/functions_date_picker.js";
// В ./helpers/functions_date_picker.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Виджеты: выбор даты", () => {
  // Playwright покажет "Виджеты: выбор даты" как название группы в отчете.
  test("дата и время попадают в результат", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runDatePickerCase(page, test);
    // Передаем page и test в functions_date_picker.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "дата и время попадают в результат".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
