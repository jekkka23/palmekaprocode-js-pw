import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из draggable_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из draggable_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertPositionChanged(screen) {
  // Вызывается из functions_draggable.js.
  // Функция сравнивает новую подпись координат с сохраненной подписью before.
  await expect(screen.position).not.toHaveText(screen.before);
  // screen.before сохранили в moveBox() до движения. Ждем, пока текущая подпись координат будет отличаться.
  await expect(screen.position).toContainText("x:");
  // Дополнительно проверяем, что обновленный текст содержит обозначение координаты x.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
