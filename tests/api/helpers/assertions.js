import { expect } from "@playwright/test";
// Из Playwright импортируем expect для проверок токена, статуса и готовых данных.

export function assertToken(token) {
  // В functions_customers.js эта функция получает значение TRAINING_API_TOKEN перед GET.
  expect(token, "Сначала задайте TRAINING_API_TOKEN").toBeTruthy();
  // Если переменная пуста, первый шаг покажет подсказку с ее именем.
}
// После успешной проверки флоу начнет работу с API.

export async function assertCustomers(response, active) {
  // Сюда передают ответ из client/customers.js и тот же active, который ушел в параметре GET.
  expect(response.status()).toBe(200);
  // Читаем статус APIResponse. Если он отличается от 200, второй шаг остановится до разбора JSON.
  const body = await response.json();
  // response.json() преобразует тело респонса в объект body, из которого ниже берем items.
  expect(body.items.length).toBeGreaterThan(0);
  // Проверяем, что в body.items есть клиенты. Это дает данные для проверки фильтра следующей строкой.
  expect(body.items.every((item) => item.active === active)).toBe(true);
  // every проверяет каждого клиента из респонса. Значение item.active должно совпасть с фильтром из флоу.
}
// После проверок флоу напечатает, что список клиентов проверен.
