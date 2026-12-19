import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertButtonTooltip(screen) {
  await expect(screen.buttonWrapper).toHaveAttribute("data-tip", "Подсказка у кнопки");
  // Сравниваем значение атрибута.
  await expect.poll(() => screen.buttonWrapper.evaluate((node) => getComputedStyle(node, "::after").visibility)).toBe("visible");
  // Дожидаемся появления CSS-подсказки.
}

export async function assertInputTooltip(screen) {
  await expect(screen.inputWrapper).toHaveAttribute("data-tip", "Подсказка у поля");
  // Сравниваем значение атрибута.
  await expect.poll(() => screen.inputWrapper.evaluate((node) => getComputedStyle(node, "::after").visibility)).toBe("visible");
  // Дожидаемся появления CSS-подсказки.
}

export async function assertTextTooltip(screen) {
  await expect(screen.textWrapper).toHaveAttribute("data-tip", "Подсказка у текста");
  // Сравниваем значение атрибута.
  await expect.poll(() => screen.textWrapper.evaluate((node) => getComputedStyle(node, "::after").visibility)).toBe("visible");
  // Дожидаемся появления CSS-подсказки.
}
