import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertEmptySelection(selection) {
  // Объявляем assertEmptySelection. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(selection.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
  await expect(selection.result).toHaveText("Ничего");
  // До кликов ничего не выбрано. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertEmptySelection.

export async function assertTwoSelected(selection) {
  // Объявляем assertTwoSelected. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(selection.first).toHaveAttribute("aria-pressed", "true");
  // Первый пункт помечен как выбранный. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
  await expect(selection.third).toHaveAttribute("aria-pressed", "true");
  // Третий пункт остается выбранным. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
  await expect(selection.result).toHaveText("1, 3");
  // Итоговая строка содержит оба номера. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertTwoSelected.

export async function assertThirdSelected(selection) {
  // Объявляем assertThirdSelected. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(selection.first).toHaveAttribute("aria-pressed", "false");
  // Первый пункт больше не выбран. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
  await expect(selection.third).toHaveAttribute("aria-pressed", "true");
  // Третий пункт остается выбранным. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
  await expect(selection.result).toHaveText("3");
  // В итоге остался один номер. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertThirdSelected.
