import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runValueSelectCase } from "./helpers/functions_select_menu.js";
// Флоу проверки: Выбрать значение.
import { runRoleSelectCase } from "./helpers/functions_role_select.js";
// Флоу проверки: Выбрать роль.
import { runColorsSelectCase } from "./helpers/functions_colors_select.js";
// Флоу проверки: Выбрать несколько цветов.

test.describe("Селекты", () => {
  test("Выбрать значение", async ({ page }) => {
    await runValueSelectCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Выбрать роль", async ({ page }) => {
    await runRoleSelectCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Выбрать несколько цветов", async ({ page }) => {
    await runColorsSelectCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
