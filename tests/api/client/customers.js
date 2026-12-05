export async function getCustomers(request, token, active) {
  // В functions_customers.js флоу передает request из спеки, личный token и нужное значение active.
  return await request.get("/api/training/customers", {
    // GET идет на /api/training/customers относительно baseURL из playwright.config.js.
    // Клиент возвращает APIResponse флоу, где его передадут в assertions.js.
    params: { active },
    // Playwright переносит active в строку реквеста. Сервер использует его как фильтр клиентов.
    headers: { Authorization: "Bearer " + token },
    // Добавляем заголовок Authorization. Значение token приходит из TRAINING_API_TOKEN во флоу.
  });
  // Закрываем параметры реквеста. Ответ вернется вместе со статусом и телом.
}
// Закрываем API-клиент. Проверки результата лежат в assertions.js.
