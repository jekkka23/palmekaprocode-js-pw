import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertFormOpen(form) {
  // После open() флоу передает form с локаторами из practice_form_page.js.
  await expect(form.heading).toBeVisible();
  // Ждем видимый h1 через form.heading из practice_form_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertSubmission(form, data) {
  // Вызывается из functions_practice_form.js.
  // Функция ждет итоговое окно и сверяет ученика, регион и город с тем же data, который ушел в submit().
  await expect(form.summary).toBeVisible();
  // summary приходит из practice_form_page.js. Сначала ждем итоговое окно, внутри него дальше ищем строки.
  await expect(form.student).toHaveText(`${data.firstName} ${data.lastName}`);
  // Из firstName и lastName собираем ожидаемую строку "Ученик" и сравниваем с ячейкой td.
  await expect(form.location).toHaveText(`${data.region}, ${data.city}`);
  // Из data.region и data.city собираем ожидаемую строку через запятую. Она должна совпасть с результатом.
}
// При ошибке флоу укажет "Шаг 3. Проверить итоговое окно".
