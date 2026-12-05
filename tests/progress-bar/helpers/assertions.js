import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из progress_bar_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из progress_bar_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertProgressStarted(screen) {
  // Вызывается из functions_progress_bar.js.
  // Функция ждет, чтобы aria-valuenow стало отличаться от нуля после запуска.
  await expect(screen.bar).not.toHaveAttribute("aria-valuenow", "0");
  // Читаем aria-valuenow у screen.bar после startProgress(). Проверка ждет любое значение, отличное от "0".
}
// При ошибке флоу укажет "Шаг 2. Запустить и дождаться прогресса".

export async function assertProgressReset(screen) {
  // Вызывается из functions_progress_bar.js.
  // Функция сверяет ноль у полосы и подпись кнопки после сброса.
  await expect(screen.bar).toHaveAttribute("aria-valuenow", "0");
  // После resetProgress() значение aria-valuenow должно вернуться к строке "0".
  await expect(screen.start).toHaveText("Запустить");
  // Читаем текст кнопки старта. Вернувшаяся подпись "Запустить" подтверждает готовность к новому запуску.
}
// При ошибке флоу укажет "Шаг 3. Сбросить и проверить начало".
