export async function resetDatabase(page) {
  // Флоу functions_customer_insert.js передает авторизованную вкладку перед INSERT и при очистке.
  return await page.request.post("/api/practice/sql", { data: { action: "reset" } });
  // POST с действием reset восстанавливает учебную базу этого аккаунта. Флоу затем сверяет HTTP-статус ответа.
}
// Возвращаем ответ reset в вызывающий шаг, чтобы ошибку сброса можно было найти в отчете.
