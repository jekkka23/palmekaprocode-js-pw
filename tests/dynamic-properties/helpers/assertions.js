import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertDelayedProperties(screen) {
  // Объявляем assertDelayedProperties. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.enabled).toBeEnabled({ timeout: 5000 });
  // Ждем, пока кнопка станет доступной после таймера. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.visible).toBeVisible({ timeout: 8000 });
  // Ждем появления второй кнопки с запасом времени. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertDelayedProperties.
