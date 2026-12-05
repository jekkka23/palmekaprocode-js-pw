import { login } from "../../helpers/login.js";
// Подключаем общий login, чтобы page.request мог использовать сессию авторизованной вкладки.
import { executeSql } from "../client/sql.js";
// client/sql.js отправит SQL на тот же эндпоинт, что используется в уроке SELECT.
import { assertQueryResult } from "./assertions.js";
// Из assertions.js переиспользуем проверку статуса, столбцов, строк и оценки задания.

const taskId = "joins-order-customer";
// Этот taskId направляет ответ в проверку задания про связь заказа и покупателя.
const sql = "SELECT orders.id, customers.name FROM orders JOIN customers ON customers.id = orders.customer_id ORDER BY orders.id";
// JOIN сопоставляет orders.customer_id с customers.id.
// В результат записываем id заказа и имя покупателя, затем сортируем по id заказа.
const columns = ["id", "name"];
// Порядок полей должен совпасть с SELECT. assertQueryResult() сверит его с columns из респонса.

export async function checkOrders(page, test) {
  // orders-join.spec.js передает page и test. Здесь собираем запрос, вход и проверки.
  await test.step("Шаг 1. Войти в SQL-тренажер", async () => {
    // Первый шаг отвечает за создание авторизованной сессии до SQL.
    await login(page);
    // login получает page, которая затем пойдет в executeSql().
    console.log("Вход для SQL выполнен");
    // Лог подтверждает готовность вкладки к реквесту.
  });
  // После входа переходим к JOIN.
  await test.step("Шаг 2. Выполнить запрос и проверить строки", async () => {
    // Второй шаг объединяет выполнение JOIN и проверку полученных данных.
    const response = await executeSql(page, taskId, sql);
    // executeSql() отправляет taskId и SQL через page.request, возвращая APIResponse.
    await assertQueryResult(response, columns);
    // assertQueryResult() сравнивает полученные поля с ожидаемыми и проверяет, что тренажер принял результат
    // JOIN.
    console.log("Столбцы и строки SQL проверены");
    // Лог появляется после успешной сверки результата.
  });
  // Закрываем шаг JOIN.
}
// Результат возвращается в orders-join.spec.js.
