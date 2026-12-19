import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runOpenNewTabCase, runOpenNewWindowCase, runOpenMessageCase } from "./helpers/functions_browser_windows.js";
// Подключаем три флоу, по одному для каждой кнопки.

test.describe("Окна браузера", () => {
  test("Кнопка открывает новую вкладку", async ({ page }) => {
    await runOpenNewTabCase(page, test);
    // Выполняем флоу только для кнопки "Открыть новую вкладку".
  });

  test("Кнопка открывает новое окно", async ({ page }) => {
    await runOpenNewWindowCase(page, test);
    // Выполняем флоу только для кнопки "Открыть новое окно".
  });

  test("Кнопка открывает сообщение", async ({ page }) => {
    await runOpenMessageCase(page, test);
    // Выполняем флоу только для кнопки "Открыть сообщение".
  });
});
