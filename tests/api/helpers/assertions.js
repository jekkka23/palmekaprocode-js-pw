import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export function assertToken(token) {
  // Токен проверяем до отправки реквеста, поэтому сообщение об ошибке будет видно на первом шаге.
  expect(token, "Сначала задайте TRAINING_API_TOKEN").toBeTruthy();
  // Пустая переменная окружения остановит тест.
}
// Здесь заканчивается функция assertToken.

export async function assertCustomers(response, active) {
  // Проверяем статус HTTP, затем поля JSON, полученного от сервера.
  expect(response.status()).toBe(200);
  // При ошибке авторизации остановимся до чтения списка.
  const body = await response.json();
  // json() разбирает тело респонса в объект JavaScript.
  expect(body.items.length).toBeGreaterThan(0);
  // Проверяем непустой список, потому что every на пустом массиве тоже возвращает true.
  expect(body.items.every((item) => item.active === active)).toBe(true);
  // Каждый клиент должен соответствовать запрошенному фильтру.
}
// Здесь заканчивается функция assertCustomers.
