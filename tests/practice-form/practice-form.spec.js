import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runPracticeFormCase } from "./helpers/functions_practice_form.js";
// В ./helpers/functions_practice_form.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Формы: анкета ученика", () => {
  // Playwright покажет "Формы: анкета ученика" как название группы в отчете.
  test("форма показывает отправленные данные ученика", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runPracticeFormCase(page, test);
    // Передаем page и test в functions_practice_form.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "форма показывает отправленные данные ученика".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
