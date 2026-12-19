import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertDraggedOrder(screen) {
  await expect(screen.result).toHaveText("Два - Три - Один - Четыре - Пять - Шесть");
  // Сравниваем текст с ожидаемым.
  await expect(screen.cards).toHaveText(["Два", "Три", "Один", "Четыре", "Пять", "Шесть"]);
  // Сравниваем текст с ожидаемым.
}

export async function assertSwappedOrder(screen) {
  await expect(screen.result).toHaveText("Два - Один - Три - Четыре - Пять - Шесть");
  // Сравниваем текст с ожидаемым.
  await expect(screen.cards).toHaveText(["Два", "Один", "Три", "Четыре", "Пять", "Шесть"]);
  // Сравниваем текст с ожидаемым.
}

export async function assertBoundaries(screen) {
  await expect(screen.raiseFirst).toBeDisabled();
  // Проверяем, что кнопка недоступна.
  await expect(screen.lowerLast).toBeDisabled();
  // Проверяем, что кнопка недоступна.
}
