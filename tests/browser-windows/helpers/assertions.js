import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertPopupContent(screen) {
  // Объявляем assertPopupContent. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.popupHeading).toBeVisible();
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.popupText).toBeVisible();
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPopupContent.
