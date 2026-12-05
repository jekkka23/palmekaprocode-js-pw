import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из sortable_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из sortable_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertCardOrder(screen) {
  // Вызывается из functions_sortable.js.
  // Функция сверяет полный порядок карточек после переноса первой к третьей.
  await expect(screen.result).toHaveText("Два - Три - Один - Четыре - Пять - Шесть");
  // В sort-result читаем весь список. После переноса "Один" стоит третьим, а остальные места тоже проверяются.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
