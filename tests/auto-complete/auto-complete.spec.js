import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runSingleColorCase } from "./helpers/functions_auto_complete.js";
// Флоу проверки: Выбрать один цвет.
import { runMultipleColorsCase } from "./helpers/functions_multiple_colors.js";
// Флоу проверки: Выбрать несколько цветов.
import { runRemoveColorCase } from "./helpers/functions_remove_color.js";
// Флоу проверки: Удалить выбранный цвет.
import { runUnknownColorCase } from "./helpers/functions_unknown_color.js";
// Флоу проверки: Неизвестный цвет без подсказок.

test.describe("Автодополнение", () => {
  test("Выбрать один цвет", async ({ page }) => {
    await runSingleColorCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Выбрать несколько цветов", async ({ page }) => {
    await runMultipleColorsCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Удалить выбранный цвет", async ({ page }) => {
    await runRemoveColorCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Неизвестный цвет без подсказок", async ({ page }) => {
    await runUnknownColorCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
