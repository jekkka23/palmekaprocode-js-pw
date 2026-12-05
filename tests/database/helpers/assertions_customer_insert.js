import { expect } from "@playwright/test";
// Подключаем expect для проверок отдельного аккаунта и результата записи.
import { assertSqlStatus } from "./assertions.js";
// Общая проверка HTTP 200 лежит в assertions.js. Используем ее и для INSERT, и для SELECT.

export function assertPrivateAccount(email, password) {
  // functions_customer_insert.js передает QA_EMAIL и QA_PASSWORD из окружения перед подготовкой базы.
  expect(email, "Задайте QA_EMAIL отдельного аккаунта").toBeTruthy();
  // В первом шаге проверяем наличие явной почты. Подсказка в ошибке называет нужную переменную.
  expect(["test-auto@palmekaprocode.ru", "open-lesson@palmeka.ru"]).not.toContain(email.trim().toLowerCase());
  // Сверяем приведенную к нижнему регистру почту со списком общих аккаунтов. Для этого теста нужен отдельный.
  expect(password, "Задайте QA_PASSWORD").toBeTruthy();
  // Проверяем, что в окружении задан пароль этого аккаунта.
}
// Дальше флоу сможет войти и сбросить только его учебную базу.

export async function assertInserted(response) {
  // Получаем ответ именно от INSERT на втором шаге.
  assertSqlStatus(response);
  // Сначала проверяем статус эндпоинта, чтобы отделить ошибку реквеста от проверки записи.
  const result = await response.json();
  // Разбираем JSON. Из него берем признак changed, который вернул тренажер.
  expect(result.changed).toBe(true);
  // changed со значением true подтверждает, что реквест изменил базу. Сохраненные поля сверит отдельный SELECT.
}
// Флоу перейдет к чтению строки по id.

export async function assertSavedCustomer(response, customer) {
  // Флоу передает сюда ответ SELECT и ожидаемый объект customer.
  assertSqlStatus(response);
  // Проверяем статус перед чтением результата SELECT.
  const result = await response.json();
  // Из JSON берем rows. В них тренажер вернул поля, перечисленные в запросе.
  expect(result.rows).toEqual([customer]);
  // Сравниваем массив из одной строки с customer. Если город отличается, ошибка третьего шага покажет
  // расхождение.
}
// После проверки флоу выполнит finally и вернет учебную базу в исходное состояние.
