import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из date_picker_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из date_picker_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertSelectedDates(screen, values) {
  // Вызывается из functions_date_picker.js.
  // Функция сверяет два значения полей и проверяет, что дата со временем появилась в результате.
  await expect(screen.date).toHaveValue(values.date);
  // Сравниваем value поля date-only со строкой values.date, которой заполнили его в enterDates().
  await expect(screen.dateTime).toHaveValue(values.dateTime);
  // Сравниваем value второго поля с values.dateTime, включая время.
  await expect(screen.result).toContainText(values.dateTime);
  // Смотрим на текст блока date-result. Он тоже должен содержать выбранную дату со временем.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
