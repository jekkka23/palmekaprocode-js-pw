import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runDraggableCase } from "./helpers/functions_draggable.js";
// В ./helpers/functions_draggable.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Взаимодействия: перетаскивание", () => {
  // Playwright покажет "Взаимодействия: перетаскивание" как название группы в отчете.
  test("указатель меняет координаты блока", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runDraggableCase(page, test);
    // Передаем page и test в functions_draggable.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "указатель меняет координаты блока".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
