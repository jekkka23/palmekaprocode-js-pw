import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertSmallDialog(screen) {
  await expect(screen.smallDialog).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.smallHeading).toHaveText("Маленькое модальное окно");
  // Сравниваем текст с ожидаемым.
  await expect(screen.smallText).toHaveText("Короткий текст для проверки открытия и закрытия.");
  // Сравниваем текст с ожидаемым.
}

export async function assertSmallClosed(screen) {
  await expect(screen.smallDialog).toBeHidden();
  // Проверяем, что элемент скрыт или удален.
}

export async function assertLargeDialog(screen) {
  await expect(screen.largeDialog).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.largeHeading).toHaveText("Большое модальное окно");
  // Сравниваем текст с ожидаемым.
  await expect(screen.largeText).toHaveText("В этом окне больше текста. Проверьте заголовок, содержимое, фокус, кнопку закрытия и исчезновение подложки после действия. Модалка остается читаемой на телефоне и не выходит за границы экрана.");
  // Сравниваем текст с ожидаемым.
}

export async function assertLargeClosed(screen) {
  await expect(screen.largeDialog).toBeHidden();
  // Проверяем, что элемент скрыт или удален.
}
