import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertAlertResult(screen) {
  // Объявляем assertAlertResult. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.result).toHaveText("Обычное уведомление закрыто");
  // Проверяем сообщение после закрытия alert. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertAlertResult.
