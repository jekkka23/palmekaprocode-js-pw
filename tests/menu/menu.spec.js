import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runHomeMenuCase } from "./helpers/functions_menu.js";
// Флоу проверки: Нажать "Главная".
import { runAboutMenuCase } from "./helpers/functions_about_menu.js";
// Флоу проверки: Нажать "О школе".
import { runWebMenuCase } from "./helpers/functions_web_menu.js";
// Флоу проверки: Открыть Веб-приложения.
import { runAndroidMenuCase } from "./helpers/functions_android_menu.js";
// Флоу проверки: Открыть Android.
import { runIosMenuCase } from "./helpers/functions_ios_menu.js";
// Флоу проверки: Открыть iOS с клавиатурным фокусом.

test.describe("Меню", () => {
  test("Нажать \"Главная\"", async ({ page }) => {
    await runHomeMenuCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Нажать \"О школе\"", async ({ page }) => {
    await runAboutMenuCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Открыть Веб-приложения", async ({ page }) => {
    await runWebMenuCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Открыть Android", async ({ page }) => {
    await runAndroidMenuCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Открыть iOS с клавиатурным фокусом", async ({ page }) => {
    await runIosMenuCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
