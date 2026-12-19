import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertWhatPanel(screen) {
  await expect(screen.whatButton).toHaveAttribute("aria-selected", "true");
  // Сравниваем значение атрибута.
  await expect(screen.whatPanel).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.whatPanel).toHaveText("Тестирование исследует продукт и сравнивает фактическое поведение с ожидаемым.");
  // Сравниваем текст с ожидаемым.
  await expect(screen.originButton).toHaveAttribute("aria-selected", "false");
  // Сравниваем значение атрибута.
  await expect(screen.useButton).toHaveAttribute("aria-selected", "false");
  // Сравниваем значение атрибута.
}

export async function assertOriginPanel(screen) {
  await expect(screen.originButton).toHaveAttribute("aria-selected", "true");
  // Сравниваем значение атрибута.
  await expect(screen.originPanel).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.originPanel).toHaveText("Ожидаемый результат берется из требований, договоренностей, стандартов и потребностей пользователя.");
  // Сравниваем текст с ожидаемым.
  await expect(screen.whatButton).toHaveAttribute("aria-selected", "false");
  // Сравниваем значение атрибута.
  await expect(screen.useButton).toHaveAttribute("aria-selected", "false");
  // Сравниваем значение атрибута.
}

export async function assertUsePanel(screen) {
  await expect(screen.useButton).toHaveAttribute("aria-selected", "true");
  // Сравниваем значение атрибута.
  await expect(screen.usePanel).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.usePanel).toHaveText("Хорошая проверка снижает неопределенность и помогает принять решение о выпуске продукта.");
  // Сравниваем текст с ожидаемым.
  await expect(screen.whatButton).toHaveAttribute("aria-selected", "false");
  // Сравниваем значение атрибута.
  await expect(screen.originButton).toHaveAttribute("aria-selected", "false");
  // Сравниваем значение атрибута.
}
