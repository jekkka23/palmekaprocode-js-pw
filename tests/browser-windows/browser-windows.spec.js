import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runOpenNewTabCase } from "./helpers/functions_browser_windows.js";
// Флоу проверки: Кнопка открывает новую вкладку.
import { runOpenNewWindowCase } from "./helpers/functions_open_new_window.js";
// Флоу проверки: Кнопка открывает новое окно.
import { runOpenMessageCase } from "./helpers/functions_open_message.js";
// Флоу проверки: Кнопка открывает сообщение.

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
