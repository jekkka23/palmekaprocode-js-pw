import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из auto_complete_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из auto_complete_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertSelectedColor(screen) {
  // Вызывается из functions_auto_complete.js.
  // Функция проверяет тег "Синий" и пустое поле после выбора подсказки.
  await expect(screen.tag).toBeVisible();
  // screen.tag ищет выбранный синий тег. Ждем, когда он появится после клика по подсказке.
  await expect(screen.input).toHaveValue("");
  // Читаем value того же поля, куда ввели prefix. После выбора ожидаем пустую строку.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
