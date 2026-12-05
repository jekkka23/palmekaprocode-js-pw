import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runResizableCase } from "./helpers/functions_resizable.js";
// В ./helpers/functions_resizable.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Взаимодействия: изменение размера", () => {
  // Playwright покажет "Взаимодействия: изменение размера" как название группы в отчете.
  test("свободный блок становится шире и выше", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runResizableCase(page, test);
    // Передаем page и test в functions_resizable.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "свободный блок становится шире и выше".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
