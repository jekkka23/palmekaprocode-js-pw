import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runParentFrameCase } from "./helpers/functions_nested_frames.js";
// Флоу проверки: Проверить родительский фрейм.
import { runChildFrameCase } from "./helpers/functions_child_frame.js";
// Флоу проверки: Проверить вложенный фрейм.

test.describe("Вложенные фреймы", () => {
  test("Проверить родительский фрейм", async ({ page }) => {
    await runParentFrameCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Проверить вложенный фрейм", async ({ page }) => {
    await runChildFrameCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
