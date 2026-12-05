import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из menu_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из menu_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertAndroidItem(screen) {
  // Вызывается из functions_menu.js.
  // Функция проверяет, что после двух наведений появилась ссылка Android с нужной подписью.
  await expect(screen.android).toBeVisible();
  // screen.android определен в menu_page.js. Ждем видимости ссылки после обоих наведений.
  await expect(screen.android).toHaveText("Android");
  // У найденной ссылки дополнительно проверяем точный видимый текст.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
