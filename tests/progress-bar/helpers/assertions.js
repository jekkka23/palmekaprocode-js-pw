import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertProgressStarted(screen) {
  // Объявляем assertProgressStarted. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.bar).not.toHaveAttribute("aria-valuenow", "0");
  // Ждем фактического изменения вместо фиксированной паузы. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
}
// Здесь заканчивается функция assertProgressStarted.

export async function assertProgressReset(screen) {
  // Объявляем assertProgressReset. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.bar).toHaveAttribute("aria-valuenow", "0");
  // Проверяем ноль после сброса. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
  await expect(screen.start).toHaveText("Запустить");
  // Проверяем исходное название кнопки. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertProgressReset.
