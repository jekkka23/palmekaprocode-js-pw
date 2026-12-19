import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runProgressCompleteCase } from "./helpers/functions_progress_bar.js";
// Флоу проверки: Запустить прогресс до 100%.
import { runProgressStopCase } from "./helpers/functions_progress_stop.js";
// Флоу проверки: Остановить прогресс.
import { runProgressResetCase } from "./helpers/functions_progress_reset.js";
// Флоу проверки: Сбросить прогресс.

test.describe("Прогресс-бар", () => {
  test("Запустить прогресс до 100%", async ({ page }) => {
    await runProgressCompleteCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Остановить прогресс", async ({ page }) => {
    await runProgressStopCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Сбросить прогресс", async ({ page }) => {
    await runProgressResetCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
