import { expect } from "@playwright/test";
// Сравниваем подтверждение вставки и фактически сохраненную строку.
import { assertSqlStatus } from "./assertions.js";
// Перед чтением JSON используем общую проверку статуса.

export function assertPrivateAccount(email, password) {
  // Перед сбросом проверяем, что пользователь явно указал отдельный аккаунт.
  expect(email, "Задайте QA_EMAIL отдельного аккаунта").toBeTruthy();
  // Пустая почта не подойдет для примера со сбросом личной базы.
  expect(["test-auto@palmekaprocode.ru", "open-lesson@palmeka.ru"]).not.toContain(email.trim().toLowerCase());
  // Общие учебные аккаунты используются другими учениками.
  expect(password, "Задайте QA_PASSWORD").toBeTruthy();
  // Пароль для отдельного аккаунта login прочитает из окружения.
}
// Здесь заканчивается функция assertPrivateAccount.

export async function assertInserted(response) {
  // Проверяем подтверждение изменения данных после INSERT.
  assertSqlStatus(response);
  // При ошибке чтения сразу увидим HTTP-статус.
  const result = await response.json();
  // rows содержит записи, найденные по id.
  expect(result.changed).toBe(true);
  // Тренажер должен сообщить об изменении личной базы.
}
// Здесь заканчивается функция assertInserted.

export async function assertSavedCustomer(response, customer) {
  // Отдельным SELECT проверяем реально сохраненную строку.
  assertSqlStatus(response);
  // При ошибке чтения сразу увидим HTTP-статус.
  const result = await response.json();
  // rows содержит записи, найденные по id.
  expect(result.rows).toEqual([customer]);
  // Должна вернуться ровно одна строка с ожидаемыми id, именем и городом.
}
// Здесь заканчивается функция assertSavedCustomer.
