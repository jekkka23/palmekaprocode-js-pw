import { getCustomers } from "../client/customers.js";
// В client/customers.js описаны путь GET, параметры и заголовок авторизации.
import { assertToken, assertCustomers } from "./assertions.js";
// В assertions.js лежат две проверки. Сначала проверим наличие токена, затем ответ API.

const active = true;
// Фильтр active используем и при отправке, и при проверке клиентов. При false проверим список неактивных.

export async function checkActiveCustomers(request, test) {
  // customers.spec.js передает фикстуру request и test для именованных шагов.
  const token = process.env.TRAINING_API_TOKEN;
  // Читаем токен из окружения. Клиент добавит его в заголовок Authorization.
  await test.step("Шаг 1. Подготовить личный токен", async () => {
    // Если токен забыли задать перед запуском, в отчете будет отдельная ошибка подготовки.
    assertToken(token);
    // assertToken() из assertions.js проверяет, что переменная содержит значение.
    console.log("Токен для учебного API задан");
    // Лог подтверждает наличие токена. Сам токен в терминал не печатается.
  });
  // Дальше токен пойдет в клиент при отправке GET.
  await test.step("Шаг 2. Получить активных клиентов и проверить список", async () => {
    // В одном шаге видны сбой реквеста и ошибка проверки ответа. Строка в trace покажет, где именно возникла
    // ошибка.
    const response = await getCustomers(request, token, active);
    // В client/customers.js getCustomers() отправляет GET с фильтром active. Сохраняем APIResponse.
    await assertCustomers(response, active);
    // В assertions.js сверяем статус и JSON из response. Каждый элемент items должен соответствовать active.
    console.log("Список активных клиентов проверен");
    // Лог появляется после проверки всего списка, включая статус и фильтр.
  });
  // Закрываем шаг работы с API.
}
// Результат шагов возвращается в customers.spec.js.
