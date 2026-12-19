import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runDateCase } from "./helpers/functions_date_picker.js";
// Флоу проверки: Выбрать дату.
import { runDateTimeCase } from "./helpers/functions_date_time.js";
// Флоу проверки: Выбрать дату и время.

test.describe("Выбор даты", () => {
  test("Выбрать дату", async ({ page }) => {
    await runDateCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Выбрать дату и время", async ({ page }) => {
    await runDateTimeCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
