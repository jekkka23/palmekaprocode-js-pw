import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertSizeIncreased(screen) {
  // Объявляем assertSizeIncreased. async позволяет дождаться действий и вернуть результат вызывающей функции.
  expect(screen.after).not.toBeNull();
  // Проверяем, что блок остался на странице.
  expect(screen.after.width).toBeGreaterThan(screen.before.width);
  // Сравниваем ширину до и после.
  expect(screen.after.height).toBeGreaterThan(screen.before.height);
  // Сравниваем высоту до и после.
}
// Здесь заканчивается функция assertSizeIncreased.
