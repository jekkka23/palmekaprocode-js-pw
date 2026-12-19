import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runDragSortCase } from "./helpers/functions_sortable.js";
// Флоу проверки: Перетащить первую карточку к третьей.
import { runRaiseCardCase } from "./helpers/functions_raise_card.js";
// Флоу проверки: Поднять карточку кнопкой.
import { runLowerCardCase } from "./helpers/functions_lower_card.js";
// Флоу проверки: Опустить карточку кнопкой.

test.describe("Сортировка", () => {
  test("Перетащить первую карточку к третьей", async ({ page }) => {
    await runDragSortCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Поднять карточку кнопкой", async ({ page }) => {
    await runRaiseCardCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Опустить карточку кнопкой", async ({ page }) => {
    await runLowerCardCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
