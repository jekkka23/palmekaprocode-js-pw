import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertBlueSelected(screen) {
  await expect(screen.blueTag).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.input).toHaveValue("");
  // Проверяем выбранное значение поля.
  await expect(screen.tags).toHaveCount(1);
  // Сверяем количество найденных элементов.
}

export async function assertTwoColors(screen) {
  await expect(screen.blueTag).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.redTag).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.tags).toHaveCount(2);
  // Сверяем количество найденных элементов.
  await expect(screen.input).toHaveValue("");
  // Проверяем выбранное значение поля.
}

export async function assertOnlyRed(screen) {
  await expect(screen.blueTag).toBeHidden();
  // Проверяем, что элемент скрыт или удален.
  await expect(screen.redTag).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.tags).toHaveCount(1);
  // Сверяем количество найденных элементов.
}

export async function assertNoSuggestions(screen) {
  await expect(screen.suggestions).toBeHidden();
  // Проверяем, что элемент скрыт или удален.
  await expect(screen.tags).toHaveCount(0);
  // Сверяем количество найденных элементов.
  await expect(screen.input).toHaveValue("Несуществующий цвет");
  // Проверяем выбранное значение поля.
}
