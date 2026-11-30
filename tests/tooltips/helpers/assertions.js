import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertTooltipVisible(screen) {
  // Объявляем assertTooltipVisible. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.wrapper).toHaveAttribute("data-tip", "Подсказка у кнопки");
  // Сверяем текст, который CSS использует для подсказки. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
  await expect.poll(() => screen.wrapper.evaluate((node) => getComputedStyle(node, "::after").visibility)).toBe("visible");
  // Дожидаемся видимости псевдоэлемента после наведения.
}
// Здесь заканчивается функция assertTooltipVisible.
