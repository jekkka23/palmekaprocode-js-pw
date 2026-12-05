import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из tabs_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из tabs_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertSelectedPanel(screen) {
  // Вызывается из functions_tabs.js.
  // Функция проверяет признак выбранной вкладки и текст ее панели.
  await expect(screen.origin).toHaveAttribute("aria-selected", "true");
  // Читаем aria-selected у кнопки origin после openOrigin(). Значение true помечает выбранную вкладку.
  await expect(screen.panel).toContainText("Ожидаемый результат берется из требований");
  // Локатор panel указывает на связанную панель. Проверяем, что открыто ее содержимое про требования.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
