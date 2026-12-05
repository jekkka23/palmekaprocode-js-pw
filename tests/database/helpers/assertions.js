import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он проверяет статус и данные SQL-респонса.

export function assertSqlStatus(response) {
  // Сюда передают APIResponse от executeSql() или resetDatabase().
  expect(response.status()).toBe(200);
  // Читаем HTTP-статус SQL-эндпоинта. При значении, отличном от 200, текущий шаг остановится здесь.
}
// После успешного статуса можно читать JSON-респонс.

export async function assertQueryResult(response, columns) {
  // Флоу передает APIResponse и ожидаемый порядок столбцов. Из этой функции он получит строки.
  assertSqlStatus(response);
  // Сначала проверяем статус, чтобы ошибка запроса была видна до разбора результата.
  const result = await response.json();
  // response.json() возвращает объект с columns, rows и оценкой задания.
  expect(result.columns).toEqual(columns);
  // Сравниваем полученный порядок столбцов с массивом columns из флоу. toEqual учитывает порядок элементов.
  expect(result.rows).toEqual(expect.any(Array));
  // Проверяем тип rows. Дальше будем обращаться к его длине и самим строкам.
  expect(result.rows.length).toBeGreaterThan(0);
  // Ждем непустой результат, чтобы следующий ассерт мог проверить данные в строках.
  expect(result.evaluation.passed).toBe(true);
  // evaluation.passed показывает, совпал ли результат с заданием из taskId, отправленного в клиенте.
  return result.rows;
  // Возвращаем rows. В проверке покупателей их дополнительно передают в assertCustomerIds().
}
// Флоу продолжит после разбора и сверки SQL-респонса.

export function assertCustomerIds(rows) {
  // checkCustomers() передает сюда строки, которые вернул assertQueryResult().
  expect(rows.every((row) => Number.isInteger(row.id))).toBe(true);
  // У каждой строки берем id. Number.isInteger проверяет, что SQL-респонс содержит целые числа.
}
// После проверки типов флоу напечатает, что столбцы и строки SQL проверены.
