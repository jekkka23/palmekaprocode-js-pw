import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertChildFrameContent(screen) {
  // Объявляем assertChildFrameContent. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.parent).toHaveCount(1);
  // Проверяем наличие одного родительского iframe. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.childText).toHaveText("Дочерний фрейм");
  // Проверяем текст на втором уровне вложенности. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertChildFrameContent.
