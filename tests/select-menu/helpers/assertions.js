import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertSelectedOptions(screen, values) {
  // Объявляем assertSelectedOptions. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.value).toHaveValue(values.value);
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  // Сравнивается текущее значение поля value, которое пользователь может изменить.
  await expect(screen.role).toHaveValue(values.role);
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  // Сравнивается текущее значение поля value, которое пользователь может изменить.
  await expect(screen.colors).toHaveValues(values.colors);
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.result).toContainText("Красный, Синий");
  // Проверяем, что форма вывела выбранные цвета. await ждет выполнения условия для локатора до таймаута.
  // toContainText ищет фрагмент внутри текста выбранного элемента. Остальной текст блока может содержать другие результаты.
}
// Здесь заканчивается функция assertSelectedOptions.
