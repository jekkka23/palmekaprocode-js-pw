import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertSliderValue(screen, expected) {
  await expect(screen.range).toHaveValue(expected);
  // Проверяем выбранное значение поля.
  await expect(screen.value).toHaveText(expected);
  // Сравниваем текст с ожидаемым.
}

export async function assertMinimum(screen) {
  await expect(screen.range).toHaveValue("0");
  // Проверяем выбранное значение поля.
  await expect(screen.value).toHaveText("0");
  // Сравниваем текст с ожидаемым.
}

export async function assertMaximum(screen) {
  await expect(screen.range).toHaveValue("100");
  // Проверяем выбранное значение поля.
  await expect(screen.value).toHaveText("100");
  // Сравниваем текст с ожидаемым.
}
