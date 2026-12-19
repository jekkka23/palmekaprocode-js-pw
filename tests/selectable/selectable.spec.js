import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runSingleSelectionCase } from "./helpers/functions_selectable.js";
// Флоу проверки: Выбрать и снять один элемент.
import { runMultipleSelectionCase } from "./helpers/functions_multiple_selection.js";
// Флоу проверки: Выбрать и снять все элементы.

test.describe("Выбор элементов", () => {
  test("Выбрать и снять один элемент", async ({ page }) => {
    await runSingleSelectionCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Выбрать и снять все элементы", async ({ page }) => {
    await runMultipleSelectionCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
