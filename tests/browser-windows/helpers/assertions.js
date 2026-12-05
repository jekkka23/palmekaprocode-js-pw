import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из browser_windows_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из browser_windows_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertPopupContent(screen) {
  // Вызывается из functions_browser_windows.js.
  // Функция проверяет заголовок и абзац через локаторы, созданные в popup.
  await expect(screen.popupHeading).toBeVisible();
  // popupHeading был создан в openNewTab() внутри новой вкладки. Ждем появления ее заголовка.
  await expect(screen.popupText).toBeVisible();
  // Второй локатор там же ищет абзац со словами "отдельная страница". Видимость подтверждает его вывод.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
