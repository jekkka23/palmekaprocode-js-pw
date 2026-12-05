import { test } from "@playwright/test";
// Из Playwright берем test. Через него здесь регистрируем группу, а во флоу именованные шаги.
import { checkActiveCustomers } from "./helpers/functions_customers.js";
// В ./helpers/functions_customers.js лежит флоу этого теста. Строки входа и проверок ищем там.

test.describe("Учебный REST API", () => {
  // Playwright покажет "Учебный REST API" как название группы в отчете.
  test("API возвращает активных клиентов", async ({ request }) => {
    // Из фикстур берем request для HTTP-реквестов. Флоу передаст его API-клиенту.
    await checkActiveCustomers(request, test);
    // Передаем request и test в functions_customers.js. await ждет завершения шагов флоу.
    // Флоу читает токен, отправляет GET и проверяет статус и JSON со списком клиентов.
  });
  // Закрываем тест "API возвращает активных клиентов".
});
// Закрываем группу. Каждый тест получает свой результат в отчете.
