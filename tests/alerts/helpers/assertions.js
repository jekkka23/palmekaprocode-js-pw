import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из alerts_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из alerts_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertAlertResult(screen) {
  // Вызывается из functions_alerts.js.
  // Функция проверяет текст страницы после того, как обработчик принял alert.
  await expect(screen.result).toHaveText("Обычное уведомление закрыто");
  // Читаем абзац alert-result из alerts_page.js. Сообщение должно подтвердить закрытие обычного уведомления.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
