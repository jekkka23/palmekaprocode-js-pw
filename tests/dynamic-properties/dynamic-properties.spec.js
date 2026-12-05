import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { runDynamicPropertiesCase } from "./helpers/functions_dynamic_properties.js";
// В ./helpers/functions_dynamic_properties.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Элементы: динамические свойства", () => {
  // Playwright покажет "Элементы: динамические свойства" как название группы в отчете.
  test("кнопки становятся доступными без паузы", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await runDynamicPropertiesCase(page, test);
    // Передаем page и test в functions_dynamic_properties.js. await ждет завершения шагов флоу.
    // В отчете Playwright свяжет ошибку внутри флоу с этим тестом и названием шага.
  });
  // Закрываем тест "кнопки становятся доступными без паузы".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
