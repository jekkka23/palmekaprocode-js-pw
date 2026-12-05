import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runDroppableCase } from "./helpers/functions_droppable.js";
// В ./helpers/functions_droppable.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Взаимодействия: зона сброса", () => {
  // Playwright покажет "Взаимодействия: зона сброса" как название группы в отчете.
  test("зона принимает перетащенный элемент", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runDroppableCase(page, test);
    // Передаем page и test в functions_droppable.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "зона принимает перетащенный элемент".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
