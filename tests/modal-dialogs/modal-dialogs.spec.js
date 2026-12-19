import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runSmallModalCase } from "./helpers/functions_modal_dialogs.js";
// Флоу проверки: Маленькое окно открывается и закрывается.
import { runLargeModalCase } from "./helpers/functions_large_modal.js";
// Флоу проверки: Большое окно открывается и закрывается.

test.describe("Модальные окна", () => {
  test("Маленькое окно открывается и закрывается", async ({ page }) => {
    await runSmallModalCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Большое окно открывается и закрывается", async ({ page }) => {
    await runLargeModalCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
