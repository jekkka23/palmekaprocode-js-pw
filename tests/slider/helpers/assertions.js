import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertSliderValue(screen) {
  // Объявляем assertSliderValue. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.range).toHaveValue("1");
  // Проверяем значение HTML-поля. await ждет выполнения условия для локатора до таймаута.
  // Сравнивается текущее значение поля value, которое пользователь может изменить.
  await expect(screen.value).toHaveText("1");
  // Проверяем показанное число. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertSliderValue.
