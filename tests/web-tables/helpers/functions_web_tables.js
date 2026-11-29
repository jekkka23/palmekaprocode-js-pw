import { test, expect } from "@playwright/test";
// Подключаем шаги и ассерты.
import { WebTablesPage } from "../pages/web_tables_page.js";
// Подключаем страницу таблицы.
import { mariaRecord } from "./test_data.js";
// Берем данные сотрудника из соседнего файла.

export async function runRecordCase(page, data = mariaRecord) {
  // Когда спека передает только page, параметр data получает запись Марии.
  const table = new WebTablesPage(page);
  // Создаем объект страницы для текущей вкладки.
  await test.step("Шаг 1. Открыть веб-таблицу", async () => {
  // Начинаем проверку исходного экрана.
    await table.open();
    // Открываем тренажер.
    await expect(table.heading).toBeVisible();
    // Проверяем заголовок таблицы.
  });
  // Завершаем первый шаг.
  await test.step("Шаг 2. Создать запись", async () => {
    // Весь ввод выполняем внутри одного шага.
    await table.addButton.click();
    // Открываем форму новой записи.
    await table.firstName.fill(data.firstName);
    // Вводим имя сотрудника.
    await table.lastName.fill(data.lastName);
    // Вводим фамилию.
    await table.email.fill(data.email);
    // Вводим почту, по которой будем искать строку.
    await table.age.fill(data.age);
    // Заполняем обязательное поле возраста.
    await table.salary.fill(data.salary);
    // Заполняем обязательное поле зарплаты.
    await table.department.fill(data.department);
    // Вводим отдел.
    await table.saveButton.click();
    // Сохраняем запись, чтобы она появилась в таблице.
  });
  // Завершаем второй шаг.
  await test.step("Шаг 3. Проверить новую строку", async () => {
  // Начинаем проверку результата.
    const row = table.rowWithEmail(data.email);
    // Находим строку по почте из тех же тестовых данных.
    await expect(row).toContainText(data.firstName);
    // Проверяем имя в найденной строке.
    await expect(row).toContainText(data.email);
    // Проверяем почту в той же строке.
  });
  // Завершаем третий шаг.
}
// Завершаем хелпер.
