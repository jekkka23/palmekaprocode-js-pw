import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { checkInsert } from "./helpers/functions_customer_insert.js";
// В ./helpers/functions_customer_insert.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Изменение личной учебной базы", () => {
  // Playwright покажет "Изменение личной учебной базы" как название группы в отчете.
  test.skip(process.env.RUN_SQL_CHANGES !== "1", "Запускайте отдельно для личного аккаунта");
  // RUN_SQL_CHANGES=1 явно включает тест, который меняет и сбрасывает личную учебную базу.

  test("новый покупатель сохраняется в БД", async ({ page }) => {
    // Playwright отдает этому тесту свою вкладку page. Флоу выполнит вход и проверки в ней.
    await checkInsert(page, test);
    // Передаем page и test в functions_customer_insert.js. await ждет завершения шагов флоу.
    // Флоу готовит отдельную базу, выполняет INSERT и SELECT. Очистка идет в finally.
  });
  // Закрываем тест "новый покупатель сохраняется в БД".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
