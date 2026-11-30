import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertSelectedPanel(screen) {
  // Объявляем assertSelectedPanel. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.origin).toHaveAttribute("aria-selected", "true");
  // Проверяем состояние вкладки. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
  await expect(screen.panel).toContainText("Ожидаемый результат берется из требований");
  // Проверяем соответствующий текст панели. await ждет выполнения условия для локатора до таймаута.
  // toContainText ищет фрагмент внутри текста выбранного элемента. Остальной текст блока может содержать другие результаты.
}
// Здесь заканчивается функция assertSelectedPanel.
