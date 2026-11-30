import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertPositionChanged(screen) {
  // Объявляем assertPositionChanged. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.position).not.toHaveText(screen.before);
  // Проверяем, что координаты изменились. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.position).toContainText("x:");
  // Проверяем формат позиции после переноса. await ждет выполнения условия для локатора до таймаута.
  // toContainText ищет фрагмент внутри текста выбранного элемента. Остальной текст блока может содержать другие результаты.
}
// Здесь заканчивается функция assertPositionChanged.
