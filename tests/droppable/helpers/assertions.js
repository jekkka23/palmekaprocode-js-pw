import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertDropAccepted(screen) {
  // Объявляем assertDropAccepted. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.zone).toHaveText("Элемент принят");
  // Проверяем текст успешного сброса. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
  await expect(screen.zone).toHaveClass(/dropped/);
  // Проверяем новый класс зоны. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertDropAccepted.
