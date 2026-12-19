import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runButtonTooltipCase } from "./helpers/functions_tooltips.js";
// Флоу проверки: Проверить подсказку кнопки.
import { runInputTooltipCase } from "./helpers/functions_input_tooltip.js";
// Флоу проверки: Проверить подсказку поля.
import { runTextTooltipCase } from "./helpers/functions_text_tooltip.js";
// Флоу проверки: Проверить подсказку текста.

test.describe("Подсказки", () => {
  test("Проверить подсказку кнопки", async ({ page }) => {
    await runButtonTooltipCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Проверить подсказку поля", async ({ page }) => {
    await runInputTooltipCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Проверить подсказку текста", async ({ page }) => {
    await runTextTooltipCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
