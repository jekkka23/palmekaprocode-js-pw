import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertDate(screen) {
  await expect(screen.date).toHaveValue("2026-10-01");
  // Проверяем выбранное значение поля.
  await expect(screen.dateResult).toHaveText("2026-10-01");
  // Сравниваем текст с ожидаемым.
  await expect(screen.dateTimeResult).toHaveText("не выбраны");
  // Сравниваем текст с ожидаемым.
}

export async function assertDateTime(screen) {
  await expect(screen.dateTime).toHaveValue("2026-10-01T12:30");
  // Проверяем выбранное значение поля.
  await expect(screen.dateTimeResult).toHaveText("2026-10-01T12:30");
  // Сравниваем текст с ожидаемым.
  await expect(screen.dateResult).toHaveText("не выбрана");
  // Сравниваем текст с ожидаемым.
}
