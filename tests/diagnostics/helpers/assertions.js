import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertFormOpen(form) {
  // После open() флоу передает form с локаторами из text_box_page.js.
  await expect(form.heading).toBeVisible();
  // Ждем видимый h1 через form.heading из text_box_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Открыть текстовые поля".

export async function assertDisplayedName(form, expectedName) {
  // Вызывается из functions_failure_demo.js.
  // Функция сравнивает результат формы с expectedName и намеренно показывает несовпадение.
  await expect(form.result).toContainText(expectedName);
  // form.result приходит из text_box_page.js, а expectedName - из functions_failure_demo.js.
  // Поле заполнили именем "Иван Петров", ожидаем "Мария". Ошибка третьего шага покажет оба значения.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
