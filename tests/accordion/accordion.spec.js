import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runQualityCase } from "./helpers/functions_accordion.js";
// Флоу проверки: Что такое качество? - раскрытие и сворачивание.
import { runTestingCase } from "./helpers/functions_testing.js";
// Флоу проверки: Зачем нужно тестирование? - раскрытие и сворачивание.
import { runAutomationCase } from "./helpers/functions_automation.js";
// Флоу проверки: Когда нужна автоматизация? - раскрытие и сворачивание.

test.describe("Аккордеон", () => {
  test("Что такое качество? - раскрытие и сворачивание", async ({ page }) => {
    await runQualityCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Зачем нужно тестирование? - раскрытие и сворачивание", async ({ page }) => {
    await runTestingCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Когда нужна автоматизация? - раскрытие и сворачивание", async ({ page }) => {
    await runAutomationCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
