import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertDropAccepted(screen) {
  await expect(screen.zone).toHaveText("Элемент принят");
  // Сравниваем текст с ожидаемым.
  await expect(screen.zone).toHaveClass(/dropped/);
  // Проверяем класс элемента.
}

export async function assertDropReset(screen) {
  await expect(screen.zone).toHaveText("Перетащите сюда");
  // Сравниваем текст с ожидаемым.
  await expect(screen.zone).not.toHaveClass(/dropped/);
  // Проверяем класс элемента.
}
