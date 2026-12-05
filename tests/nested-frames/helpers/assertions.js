import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из nested_frames_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из nested_frames_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertChildFrameContent(screen) {
  // Вызывается из functions_nested_frames.js.
  // Функция проверяет наличие внешнего iframe и читает текст из документа дочернего.
  await expect(screen.parent).toHaveCount(1);
  // screen.parent смотрит в основной DOM. Проверяем, что найден единственный внешний iframe.
  await expect(screen.childText).toHaveText("Дочерний фрейм");
  // childText построен через два frameLocator. Сравниваем текст внутри дочернего документа.
}
// При ошибке флоу укажет "Шаг 2. Проверить текст во вложенном фрейме".
