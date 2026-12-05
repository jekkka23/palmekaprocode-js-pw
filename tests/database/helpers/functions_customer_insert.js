import { login } from "../../helpers/login.js";
// В tests/helpers/login.js лежит общий вход. Здесь он работает с отдельным аккаунтом из окружения.
import { resetDatabase } from "../client/reset_database.js";
// client/reset_database.js подготовит личную базу до записи и восстановит ее после упражнения.
import { executeSql } from "../client/sql.js";
// executeSql() из client/sql.js отправит и INSERT, и SELECT через одну вкладку.
import { assertSqlStatus } from "./assertions.js";
// Общая проверка статуса используется для обоих сбросов базы.
import { assertPrivateAccount, assertInserted, assertSavedCustomer } from "./assertions_customer_insert.js";
// В assertions_customer_insert.js лежат проверки отдельного аккаунта, изменения и сохраненной строки.


const insertSql = "INSERT INTO customers (id, name, email, city, joined_at, active) VALUES (109, 'Никита Сергеев', 'nikita@example.ru', 'Тюмень', '2026-06-15', 1)";
// INSERT задает поля нового покупателя. id 109 дальше нужен, чтобы найти именно его.
const selectSql = "SELECT id, name, city FROM customers WHERE id = 109";
// SELECT по id 109 читает только те поля, которые будем сравнивать после записи.
const customer = { id: 109, name: "Никита Сергеев", city: "Тюмень" };
// Объект customer задает ожидаемый результат SELECT. Его поля соответствуют id, name и city из запроса.

export async function checkInsert(page, test) {
  // customer-insert.spec.js передает сюда page и test. Работаем в рамках одного аккаунта и отчета.
  await test.step("Шаг 1. Войти в отдельный аккаунт и подготовить базу", async () => {
    // Этот шаг подтверждает отдельный аккаунт, входит и готовит исходные данные.
    assertPrivateAccount(process.env.QA_EMAIL, process.env.QA_PASSWORD);
    // assertPrivateAccount() проверяет данные окружения до вызова resetDatabase().
    await login(page);
    // login использует те же QA_EMAIL и QA_PASSWORD и оставляет сессию во вкладке.
    assertSqlStatus(await resetDatabase(page));
    // Через эту вкладку сбрасываем базу отдельного ученика. Проверяем HTTP-статус сброса.
    console.log("Личная база подготовлена");
    // Лог появится после проверки аккаунта, входа и успешного сброса.
  });
  // Теперь можно начать упражнение со стартовым набором данных.
  try {
    // В блоке try идут запись и чтение. Следующий блок finally выполнится и при провале ассерта.
    await test.step("Шаг 2. Добавить покупателя", async () => {
      // Этот шаг проверяет ответ именно на INSERT.
      const response = await executeSql(page, "changes-insert-customer", insertSql);
      // Передаем insertSql и id упражнения в executeSql(). Ответ пойдет в assertInserted().
      await assertInserted(response);
      // Функция из assertions_customer_insert.js сверяет статус и changed у SQL-респонса.
      console.log("Покупатель добавлен");
      // Лог показывает, что тренажер подтвердил изменение.
    });
    // Дальше читаем строку отдельным SQL-реквестом.
    await test.step("Шаг 3. Прочитать строку по ключу", async () => {
      // Этот шаг проверяет, какие данные фактически сохранились.
      const response = await executeSql(page, "tables-customers", selectSql);
      // Отправляем SELECT из selectSql. По ключу 109 он читает строку, добавленную на предыдущем шаге.
      await assertSavedCustomer(response, customer);
      // assertSavedCustomer() сравнивает rows из респонса с customer. Здесь будет видно несовпадение города.
      console.log("Сохраненная строка проверена");
      // Лог появится после чтения и проверки всей строки.
    });
    // Закрываем шаг чтения.
  } finally {
    // finally выполняется после действий из try. Это отдельное место для восстановления базы.
    await test.step("Шаг 4. Вернуть личную базу в исходное состояние", async () => {
      // У очистки свое имя шага. Так ошибку сброса можно отличить от ошибки INSERT или SELECT.
      assertSqlStatus(await resetDatabase(page));
      // resetDatabase() повторно использует сессию этой вкладки. assertSqlStatus() проверяет, что база
      // восстановлена.
      console.log("Личная база восстановлена");
      // Лог показывает успешный ответ на сброс после упражнения.
    });
    // Закрываем шаг восстановления.
  }
  // Закрываем finally после завершения очистки.
}
// Управление возвращается в customer-insert.spec.js вместе с результатом теста.
