import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из droppable_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из droppable_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertDropAccepted(screen) {
  // Вызывается из functions_droppable.js.
  // Функция сверяет сообщение в зоне сброса и ее класс после переноса.
  await expect(screen.zone).toHaveText("Элемент принят");
  // В зоне drop-zone проверяем текст, который тренажер показывает после успешного сброса.
  await expect(screen.zone).toHaveClass(/dropped/);
  // Регулярное выражение ищет dropped в классе зоны. Этот признак подтверждает смену состояния элемента.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
