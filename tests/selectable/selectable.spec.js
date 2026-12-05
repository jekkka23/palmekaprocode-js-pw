import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runSelectableCase } from "./helpers/functions_selectable.js";
// В ./helpers/functions_selectable.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Взаимодействия: выбор элементов", () => {
  // Playwright покажет "Взаимодействия: выбор элементов" как название группы в отчете.
  test("выбранные элементы появляются в результате", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runSelectableCase(page, test);
    // Передаем page и test в functions_selectable.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "выбранные элементы появляются в результате".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
