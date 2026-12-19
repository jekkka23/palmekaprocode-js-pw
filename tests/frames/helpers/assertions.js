import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertLargeFrame(screen) {
  await expect(screen.largeFrame).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.largeHeading).toHaveText("Первый фрейм");
  // Сравниваем текст с ожидаемым.
}

export async function assertSmallFrame(screen) {
  await expect(screen.smallFrame).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.smallHeading).toHaveText("Второй фрейм");
  // Сравниваем текст с ожидаемым.
}
