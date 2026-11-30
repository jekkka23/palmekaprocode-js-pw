import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertFrameContent(screen) {
  // Объявляем assertFrameContent. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.frame).toHaveCount(1);
  // Проверяем один iframe на основной странице. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.frameHeading).toHaveText("Первый фрейм");
  // Проверяем текст в отдельном DOM фрейма. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertFrameContent.
