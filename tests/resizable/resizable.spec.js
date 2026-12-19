import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runLimitedResizeCase } from "./helpers/functions_resizable.js";
// Флоу проверки: Изменить размер ограниченного блока.
import { runFreeResizeCase } from "./helpers/functions_free_resize.js";
// Флоу проверки: Изменить размер свободного блока.

test.describe("Изменение размера", () => {
  test("Изменить размер ограниченного блока", async ({ page }) => {
    await runLimitedResizeCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Изменить размер свободного блока", async ({ page }) => {
    await runFreeResizeCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
