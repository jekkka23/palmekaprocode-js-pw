export async function resetDatabase(page) {
  // Сброс восстанавливает учебную базу текущего аккаунта. Вызываем его в отдельном тесте записи.
  return await page.request.post("/api/practice/sql", { data: { action: "reset" } });
  // Передаем команду reset тому же SQL-тренажеру.
}
// Здесь заканчивается функция resetDatabase.
