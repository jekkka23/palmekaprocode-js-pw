import { login } from "../../helpers/login.js";
// Общий login из tests/helpers/login.js авторизует вкладку, которую потом использует SQL-клиент.
import { executeSql } from "../client/sql.js";
// В client/sql.js описан POST в учебную базу.
import { assertQueryResult, assertCustomerIds } from "./assertions.js";
// Из assertions.js берем проверку SQL-респонса и отдельную проверку id у возвращенных строк.

const taskId = "tables-customers";
// Клиент отправит taskId вместе с SQL. Тренажер подберет по нему ожидаемый ответ упражнения.
const sql = "SELECT id, name FROM customers ORDER BY id";
// Этот SELECT берет id и name покупателей. ORDER BY id задает порядок возвращаемых строк.
const columns = ["id", "name"];
// Ожидаемый порядок полей передаем assertQueryResult() вместе с ответом.

export async function checkCustomers(page, test) {
  // customers-sql.spec.js передает сюда page из Playwright и test для именованных шагов.
  await test.step("Шаг 1. Войти в SQL-тренажер", async () => {
    // В отчете отделяем вход от работы с SQL. Так видно, до какого шага дошел тест.
    await login(page);
    // Создаем сессию в тестовой вкладке через общий хелпер. page.request дальше использует ее куки.
    console.log("Вход для SQL выполнен");
    // Лог подтверждает, что вход выполнен до отправки SQL.
  });
  // На втором шаге используем тот же page.
  await test.step("Шаг 2. Выполнить запрос и проверить строки", async () => {
    // Теперь отправим SQL, разберем респонс и проверим данные в строках.
    const response = await executeSql(page, taskId, sql);
    // executeSql() из client/sql.js получает вкладку, id задания и текст SELECT. Из него приходит APIResponse.
    const rows = await assertQueryResult(response, columns);
    // assertQueryResult() из assertions.js проверяет статус, столбцы и оценку задания, затем возвращает rows.
    assertCustomerIds(rows);
    // Берем только что возвращенные rows и сверяем тип id у каждого покупателя.
    console.log("Столбцы и строки SQL проверены");
    // Лог появится, когда проверены и колонки, и id в строках.
  });
  // Закрываем шаг проверки SELECT.
}
// Результат возвращается в customers-sql.spec.js.
