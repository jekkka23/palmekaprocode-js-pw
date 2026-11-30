import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertInitiallyClosed(accordion) {
  // Объявляем assertInitiallyClosed. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(accordion.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
  await expect(accordion.button).toHaveAttribute("aria-expanded", "false");
  // Кнопка снова сообщает о закрытом состоянии. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
}
// Здесь заканчивается функция assertInitiallyClosed.

export async function assertExpanded(accordion) {
  // Объявляем assertExpanded. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(accordion.button).toHaveAttribute("aria-expanded", "true");
  // Кнопка сообщает, что панель открыта. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
  await expect(accordion.panel).toContainText("Автоматизация полезна");
  // Проверяем текст именно открытой панели. await ждет выполнения условия для локатора до таймаута.
  // toContainText ищет фрагмент внутри текста выбранного элемента. Остальной текст блока может содержать другие результаты.
}
// Здесь заканчивается функция assertExpanded.

export async function assertCollapsed(accordion) {
  // Объявляем assertCollapsed. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(accordion.button).toHaveAttribute("aria-expanded", "false");
  // Кнопка снова сообщает о закрытом состоянии. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
  await expect(accordion.panel).toBeHidden();
  // Панель исчезла со страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertCollapsed.
