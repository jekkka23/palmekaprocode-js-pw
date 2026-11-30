export async function getCustomers(request, token, active) {
  // Передаем фикстуру HTTP, личный токен и логический фильтр клиентов.
  return await request.get("/api/training/customers", {
    // GET читает коллекцию. Относительный адрес разрешится по baseURL проекта.
    params: { active },
    // Playwright добавит к адресу параметр active=true или active=false.
    headers: { Authorization: "Bearer " + token },
    // Учебный API узнает аккаунт по заголовку Authorization.
  });
  // Завершаем объект параметров и HTTP-вызов.
}
// Здесь заканчивается функция getCustomers.
