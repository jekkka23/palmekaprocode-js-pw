import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertSelectedColor(screen) {
  // Объявляем assertSelectedColor. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.tag).toBeVisible();
  // Проверяем, что выбранный цвет стал тегом. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.input).toHaveValue("");
  // После выбора поле должно очиститься. await ждет выполнения условия для локатора до таймаута.
  // Сравнивается текущее значение поля value, которое пользователь может изменить.
}
// Здесь заканчивается функция assertSelectedColor.
