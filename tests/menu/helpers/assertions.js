import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertAndroidItem(screen) {
  // Объявляем assertAndroidItem. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.android).toBeVisible();
  // Проверяем, что ссылка Android показана. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.android).toHaveText("Android");
  // Проверяем конкретный пункт меню. await ждет выполнения условия для локатора до таймаута.
  // toHaveText сравнивает весь текст элемента с ожиданием после нормализации пробелов.
}
// Здесь заканчивается функция assertAndroidItem.
