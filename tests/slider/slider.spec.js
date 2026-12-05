import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runSliderCase } from "./helpers/functions_slider.js";
// В ./helpers/functions_slider.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Виджеты: слайдер", () => {
  // Playwright покажет "Виджеты: слайдер" как название группы в отчете.
  test("клавиши меняют значение слайдера", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runSliderCase(page, test);
    // Передаем page и test в functions_slider.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "клавиши меняют значение слайдера".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
