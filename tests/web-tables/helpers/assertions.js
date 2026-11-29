


import { expect } from "@playwright/test";
// import подключает именованный экспорт expect. Фигурные скобки выбирают его из пакета после from.
// expect начинает проверку Playwright. Следующий метод после точки уточнит, какой результат мы ждем.

export async function assertTableOpen(table) {
  // function объявляет функцию с именем assertTableOpen. export открывает ее для импорта, async позволяет ждать результат проверки.
  // Параметр table получит объект WebTablesPage из флоу. Передаем ту же страницу, в которой идет тест.
  await expect(table.heading).toBeVisible();
  // table.heading - локатор заголовка из конструктора страницы. Передаем его в круглые скобки expect.
  // toBeVisible() ждет, пока элемент станет видимым. await удерживает следующий шаг, пока проверка не пройдет или не истечет ее таймаут.
}
// Здесь заканчивается функция assertTableOpen().

export async function assertRecord(table, record) {
  // При вызове передадим два аргумента по порядку: страницу table и объект сотрудника record.
  // Имя assertRecord понадобится во флоу создания и в проверке поиска ниже.
  const row = table.rowWithEmail(record.email);
  // const заводит переменную row. Берем почту через record.email и передаем ее методу страницы rowWithEmail.
  // Метод возвращает локатор конкретной строки. Сохраняем его, чтобы обе следующие проверки работали с одной строкой.
  await expect(row).toContainText(record.firstName);
  // row задает область проверки. toContainText ждет, пока ее текст будет содержать значение из record.firstName.
  // Для записи Марии ожидаем "Мария". Если нужного текста не окажется до таймаута, Playwright отметит шаг как упавший.
  await expect(row).toContainText(record.email);
  // В тот же expect передаем тот же локатор row, но теперь ожидаем почту из record.email.
  // Так обе проверки относятся к одному сотруднику, даже когда в таблице несколько строк.
}
// Здесь заканчивается функция assertRecord().

export async function assertSingleSearchResult(table, record) {
  // Объявляем проверку отфильтрованной таблицы. table даст нам список строк, record хранит ожидаемого сотрудника.
  await expect(table.rows).toHaveCount(1);
  // table.rows охватывает все tr в tbody. Метод toHaveCount сравнивает количество совпадений с аргументом.
  // Число 1 без кавычек означает, что после фильтра должна остаться ровно одна строка.
  await assertRecord(table, record);
  // Вызываем уже написанную выше функцию. Одной оставшейся строки мало: проверяем в ней имя и почту нужного сотрудника.
  // await дожидается обеих текстовых проверок до завершения текущего шага.
}
// Здесь заканчивается функция assertSingleSearchResult().

