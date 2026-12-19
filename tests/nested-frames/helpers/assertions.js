import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertParentFrame(screen) {
  await expect(screen.parent).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.parentText).toHaveText("Родительский фрейм");
  // Сравниваем текст с ожидаемым.
}

export async function assertChildFrame(screen) {
  await expect(screen.child).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.childText).toHaveText("Дочерний фрейм");
  // Сравниваем текст с ожидаемым.
}
