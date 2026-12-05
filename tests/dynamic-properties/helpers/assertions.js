import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из dynamic_properties_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из dynamic_properties_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertDelayedProperties(screen) {
  // Вызывается из functions_dynamic_properties.js.
  // Функция ждет доступности enable-after и видимости отдельной visible-after.
  await expect(screen.enabled).toBeEnabled({ timeout: 5000 });
  // Ждем доступности кнопки enable-after до 5 секунд. Шаг до этого подтвердил только ее видимость.
  await expect(screen.visible).toBeVisible({ timeout: 8000 });
  // У кнопки visible-after другая задача - появиться на экране. Для этого ожидания задано до 8 секунд.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
