import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertValue(screen) {
  await expect(screen.value).toHaveValue("group-two");
  // Проверяем выбранное значение поля.
  await expect(screen.valueResult).toHaveText("group-two");
  // Сравниваем текст с ожидаемым.
}

export async function assertRole(screen) {
  await expect(screen.role).toHaveValue("mentor");
  // Проверяем выбранное значение поля.
  await expect(screen.roleResult).toHaveText("mentor");
  // Сравниваем текст с ожидаемым.
}

export async function assertColors(screen) {
  await expect(screen.colors).toHaveValues(["Красный", "Синий"]);
  // Проверяем выбранное значение поля.
  await expect(screen.colorsResult).toHaveText("Красный, Синий");
  // Сравниваем текст с ожидаемым.
}

export async function assertOnlyBlue(screen) {
  await expect(screen.colors).toHaveValues(["Синий"]);
  // Проверяем выбранное значение поля.
  await expect(screen.colorsResult).toHaveText("Синий");
  // Сравниваем текст с ожидаемым.
}
