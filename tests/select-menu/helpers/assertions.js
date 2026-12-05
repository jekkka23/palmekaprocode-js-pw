import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из select_menu_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из select_menu_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertSelectedOptions(screen, values) {
  // Вызывается из functions_select_menu.js.
  // Функция сверяет значения двух одиночных списков, массив цветов и текст результата.
  await expect(screen.value).toHaveValue(values.value);
  // Читаем значение выбранного option в первом select и сравниваем с values.value из флоу.
  await expect(screen.role).toHaveValue(values.role);
  // Во втором списке читаем выбранную роль и сравниваем с values.role.
  await expect(screen.colors).toHaveValues(values.colors);
  // toHaveValues сверяет выбранные значения множественного select с массивом values.colors.
  await expect(screen.result).toContainText("Красный, Синий");
  // Блок результата должен вывести оба названия цветов. Проверяем уже отображаемый текст.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
