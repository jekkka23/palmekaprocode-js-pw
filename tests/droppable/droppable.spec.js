import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runDropCase } from "./helpers/functions_droppable.js";
// Флоу проверки: Перетащить элемент в зону сброса.
import { runResetDropCase } from "./helpers/functions_reset_drop.js";
// Флоу проверки: Сбросить результат перетаскивания.

test.describe("Зона сброса", () => {
  test("Перетащить элемент в зону сброса", async ({ page }) => {
    await runDropCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Сбросить результат перетаскивания", async ({ page }) => {
    await runResetDropCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
