import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertEmptySelection(screen) {
  await expect(screen.result).toHaveText("Ничего");
  // Сравниваем текст с ожидаемым.
  await expect(screen.selectedCards).toHaveCount(0);
  // Сверяем количество найденных элементов.
}

export async function assertFirstSelected(screen) {
  await expect(screen.first).toHaveAttribute("aria-pressed", "true");
  // Сравниваем значение атрибута.
  await expect(screen.result).toHaveText("1");
  // Сравниваем текст с ожидаемым.
  await expect(screen.selectedCards).toHaveCount(1);
  // Сверяем количество найденных элементов.
}

export async function assertAllSelected(screen) {
  await expect(screen.result).toHaveText("1, 2, 3, 4, 5, 6");
  // Сравниваем текст с ожидаемым.
  await expect(screen.selectedCards).toHaveCount(6);
  // Сверяем количество найденных элементов.
}
