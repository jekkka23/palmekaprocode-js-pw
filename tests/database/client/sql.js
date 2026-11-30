export async function executeSql(page, taskId, sql) {
  // page.request использует cookie вкладки, в которой уже выполнен login.
  return await page.request.post("/api/practice/sql", {
    // Отправляем SQL в тренажер текущего аккаунта через POST.
    data: { action: "execute", taskId, sql },
    // execute запускает запрос, taskId указывает проверяемое задание, sql содержит его текст.
  });
  // Завершаем объект параметров и HTTP-вызов.
}
// Здесь заканчивается функция executeSql.
