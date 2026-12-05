export async function executeSql(page, taskId, sql) {
  // Этот клиент принимает вкладку из флоу, id упражнения taskId и строку SQL.
  return await page.request.post("/api/practice/sql", {
    // page.request отправляет POST с куки той же вкладки. Сервер выполняет SQL от имени вошедшего ученика.
    data: { action: "execute", taskId, sql },
    // В data передаем действие execute, id задания и текст запроса. id определяет, с чем сверить результат.
  });
  // Ответ POST возвращается вызывающему флоу. Его тело и статус проверяют в helpers/assertions.js.
}
// Закрываем общий клиент SELECT, JOIN и INSERT. Каждый флоу передает свой SQL.
