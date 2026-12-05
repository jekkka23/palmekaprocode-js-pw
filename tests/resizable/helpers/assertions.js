import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из resizable_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из resizable_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertSizeIncreased(screen) {
  // Вызывается из functions_resizable.js.
  // Функция сравнивает замеры after и before по ширине и высоте.
  expect(screen.after).not.toBeNull();
  // after получен в конце resizeBox(). Сначала проверяем, что повторный boundingBox вернул границы блока.
  expect(screen.after.width).toBeGreaterThan(screen.before.width);
  // Сравниваем ширину после движения с исходной шириной before.
  expect(screen.after.height).toBeGreaterThan(screen.before.height);
  // Отдельно сравниваем высоту, чтобы подтвердить увеличение блока по второй оси.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
