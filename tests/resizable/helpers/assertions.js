import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertLimitedSize(screen) {
  expect(screen.after).not.toBeNull();
  expect(screen.after.height).toBeGreaterThan(screen.before.height);
  // Проверяем увеличение значения.
  expect(screen.after.width).toBeLessThanOrEqual(screen.limit.width);
  // Проверяем соблюдение верхней границы.
  expect(screen.after.height).toBeLessThanOrEqual(screen.limit.height);
  // Проверяем соблюдение верхней границы.
}

export async function assertFreeSize(screen) {
  expect(screen.after).not.toBeNull();
  expect(screen.after.width).toBeGreaterThan(screen.before.width);
  // Проверяем увеличение значения.
  expect(screen.after.height).toBeGreaterThan(screen.before.height);
  // Проверяем увеличение значения.
}
