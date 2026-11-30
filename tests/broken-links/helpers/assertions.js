import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(screen) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertImageLoaded(screen) {
  // Объявляем assertImageLoaded. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.validImage).toHaveJSProperty("complete", true);
  // Дожидаемся завершения загрузки рабочего файла. await ждет выполнения условия для локатора до таймаута.
  await expect.poll(() => screen.validImage.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  // Сравниваем результат с ожидаемым значением, указанным в проверке.
}
// Здесь заканчивается функция assertImageLoaded.

export async function assertImageBroken(screen) {
  // Объявляем assertImageBroken. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.brokenImage).toHaveJSProperty("complete", true);
  // Сравниваем результат с ожидаемым значением, указанным в проверке. await ждет выполнения условия для локатора до таймаута.
  await expect(screen.brokenImage).toHaveJSProperty("naturalWidth", 0);
  // Проверяем, что битая картинка не загрузилась. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertImageBroken.

export async function assertMissingPath(screen) {
  // Объявляем assertMissingPath. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(screen.brokenLink).toHaveAttribute("href", "/practice/page-does-not-exist");
  // Проверяем адрес битой ссылки. await ждет выполнения условия для локатора до таймаута.
  // Первый аргумент - имя HTML-атрибута, второй - ожидаемое строковое значение.
}
// Здесь заканчивается функция assertMissingPath.
