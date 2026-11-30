import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertPracticeDestination(screen) {
  // Объявляем assertPracticeDestination. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.page).toHaveURL(/\/practice$/);
  // Проверяем адрес после перехода. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.fieldHeading).toBeVisible();
  // Проверяем заголовок страницы назначения. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPracticeDestination.
