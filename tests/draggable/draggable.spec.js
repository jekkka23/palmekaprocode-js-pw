import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runMoveBoxCase } from "./helpers/functions_draggable.js";
// Флоу проверки: Переместить блок мышью.
import { runDragBoundaryCase } from "./helpers/functions_drag_boundary.js";
// Флоу проверки: Проверить границу перетаскивания.

test.describe("Перетаскивание", () => {
  test("Переместить блок мышью", async ({ page }) => {
    await runMoveBoxCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Проверить границу перетаскивания", async ({ page }) => {
    await runDragBoundaryCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
