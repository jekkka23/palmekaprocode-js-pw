import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runNestedFramesCase } from "./helpers/functions_nested_frames.js";
// В ./helpers/functions_nested_frames.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Окна и уведомления: вложенные iframe", () => {
  // Playwright покажет "Окна и уведомления: вложенные iframe" как название группы в отчете.
  test("XPath проходит в дочерний iframe", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runNestedFramesCase(page, test);
    // Передаем page и test в functions_nested_frames.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "XPath проходит в дочерний iframe".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
