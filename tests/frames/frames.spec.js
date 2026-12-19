import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runLargeFrameCase } from "./helpers/functions_frames.js";
// Флоу проверки: Проверить большой iframe.
import { runSmallFrameCase } from "./helpers/functions_small_frame.js";
// Флоу проверки: Проверить маленький iframe.

test.describe("Фреймы", () => {
  test("Проверить большой iframe", async ({ page }) => {
    await runLargeFrameCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Проверить маленький iframe", async ({ page }) => {
    await runSmallFrameCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
