import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export function assertSqlStatus(response) {
  // Проверяем HTTP отдельно, чтобы различать ошибку вызова и неверный результат SQL.
  expect(response.status()).toBe(200);
  // Результат упражнения приходит в JSON успешного респонса.
}
// Здесь заканчивается функция assertSqlStatus.

export async function assertQueryResult(response, columns) {
  // Для SELECT и JOIN используем общий порядок проверок.
  assertSqlStatus(response);
  // При ошибке чтения сразу увидим HTTP-статус.
  const result = await response.json();
  // rows содержит записи, найденные по id.
  expect(result.columns).toEqual(columns);
  // Имена и порядок столбцов должны совпадать с ожидаемыми.
  expect(result.rows).toEqual(expect.any(Array));
  // Строки приходят массивом объектов.
  expect(result.rows.length).toBeGreaterThan(0);
  // Убеждаемся, что тренажер действительно вернул данные.
  expect(result.evaluation.passed).toBe(true);
  // Встроенная проверка сравнивает ответ с результатом задания.
  return result.rows;
  // Возвращаем проверенный массив для дополнительных ассертов данного флоу.
}
// Здесь заканчивается функция assertQueryResult.

export function assertCustomerIds(rows) {
  // Проверяем тип ключа в каждой строке из таблицы customers.
  expect(rows.every((row) => Number.isInteger(row.id))).toBe(true);
  // Все id в выборке должны быть целыми числами.
}
// Здесь заканчивается функция assertCustomerIds.
