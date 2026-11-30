import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertSelectedDates(screen, values) {
  // Объявляем assertSelectedDates. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.date).toHaveValue(values.date);
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  // Сравнивается текущее значение поля value, которое пользователь может изменить.
  await expect(screen.dateTime).toHaveValue(values.dateTime);
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  // Сравнивается текущее значение поля value, которое пользователь может изменить.
  await expect(screen.result).toContainText(values.dateTime);
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  // toContainText ищет фрагмент внутри текста выбранного элемента. Остальной текст блока может содержать другие результаты.
}
// Здесь заканчивается функция assertSelectedDates.
