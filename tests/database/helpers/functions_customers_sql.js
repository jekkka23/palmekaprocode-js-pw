import { login } from "../../helpers/login.js";
// Берем общий login. Передадим ему вкладку текущего теста, чтобы следующие действия выполнялись после входа.
import { executeSql } from "../client/sql.js";
// Импортируем executeSql из модуля после from. Относительный путь отсчитывается от этого файла.
import { assertQueryResult, assertCustomerIds } from "./assertions.js";
// Импортируем assertQueryResult, assertCustomerIds из модуля после from. Относительный путь отсчитывается от этого файла.

const taskId = "tables-customers";
// Идентификатор связывает запрос с проверкой в тренажере.
const sql = "SELECT id, name FROM customers ORDER BY id";
// SELECT берет id и name из customers, ORDER BY задает порядок строк.
const columns = ["id", "name"];
// Ожидаем два столбца в порядке, который указали в SELECT.

export async function checkCustomers(page, test) {
  // Экспортируем checkCustomers. Функция получает фикстуру из спеки и test для именованных шагов.
  await test.step("Шаг 1. Войти в SQL-тренажер", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    await login(page);
    // Входим под учебным аккаунтом. await дожидается открытия кабинета в этой вкладке.
    console.log("Вход для SQL выполнен");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.
  await test.step("Шаг 2. Выполнить запрос и проверить строки", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    const response = await executeSql(page, taskId, sql);
    // Клиент вернет респонс с результатом запроса для текущей вкладки.
    const rows = await assertQueryResult(response, columns);
    // Берем проверенные строки для отдельной проверки типа id.
    assertCustomerIds(rows);
    // Сверяем типы ключей у всех покупателей.
    console.log("Столбцы и строки SQL проверены");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.
}
// Здесь заканчивается функция checkCustomers.
