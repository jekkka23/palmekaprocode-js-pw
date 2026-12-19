import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertInitialPosition(screen) {
  await expect(screen.position).toHaveText("x: 24, y: 24");
  // Сравниваем текст с ожидаемым.
}

export async function assertMovedPosition(screen) {
  await expect(screen.position).toHaveText("x: 114, y: 79");
  // Сравниваем текст с ожидаемым.
}

export async function assertTopLeftPosition(screen) {
  await expect(screen.position).toHaveText("x: 0, y: 0");
  // Сравниваем текст с ожидаемым.
}
