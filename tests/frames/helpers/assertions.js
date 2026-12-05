import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из frames_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из frames_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertFrameContent(screen) {
  // Вызывается из functions_frames.js.
  // Функция проверяет количество внешних iframe и заголовок внутри выбранного фрейма.
  await expect(screen.frame).toHaveCount(1);
  // screen.frame ищет тег iframe в основном документе. Проверяем, что такой тег ровно один.
  await expect(screen.frameHeading).toHaveText("Первый фрейм");
  // screen.frameHeading уже смотрит внутрь iframe через frameLocator. Здесь читаем текст его заголовка.
}
// При ошибке флоу укажет "Шаг 2. Проверить содержимое фрейма".
