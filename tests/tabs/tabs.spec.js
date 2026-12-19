import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runWhatTabCase } from "./helpers/functions_tabs.js";
// Флоу проверки: Открыть вкладку "Что".
import { runOriginTabCase } from "./helpers/functions_origin_tab.js";
// Флоу проверки: Открыть вкладку "Откуда".
import { runUseTabCase } from "./helpers/functions_use_tab.js";
// Флоу проверки: Открыть вкладку "Польза".

test.describe("Вкладки", () => {
  test("Открыть вкладку \"Что\"", async ({ page }) => {
    await runWhatTabCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Открыть вкладку \"Откуда\"", async ({ page }) => {
    await runOriginTabCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Открыть вкладку \"Польза\"", async ({ page }) => {
    await runUseTabCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
