import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runSliderStepCase } from "./helpers/functions_slider.js";
// Флоу проверки: Изменить значение слайдера.
import { runSliderLimitsCase } from "./helpers/functions_slider_limits.js";
// Флоу проверки: Проверить границы слайдера.

test.describe("Слайдер", () => {
  test("Изменить значение слайдера", async ({ page }) => {
    await runSliderStepCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Проверить границы слайдера", async ({ page }) => {
    await runSliderLimitsCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
