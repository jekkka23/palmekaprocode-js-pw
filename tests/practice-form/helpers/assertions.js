import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertFormOpen(form) {
  // Объявляем assertFormOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(form.heading).toBeVisible();
  // Проверяем нужный заголовок. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertFormOpen.

export async function assertSubmission(form, data) {
  // Объявляем assertSubmission. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(form.summary).toBeVisible();
  // Дожидаемся появления итогового окна. await ждет выполнения условия для локатора до таймаута.
  await expect(form.student).toHaveText(`${data.firstName} ${data.lastName}`);
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
  await expect(form.location).toHaveText(`${data.region}, ${data.city}`);
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertSubmission.
