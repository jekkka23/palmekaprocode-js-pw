import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertQualityExpanded(screen) {
  await expect(screen.qualityButton).toHaveAttribute("aria-expanded", "true");
  // Сравниваем значение атрибута.
  await expect(screen.qualityPanel).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.qualityPanel).toHaveText("Качество показывает, насколько продукт решает задачи пользователя и соответствует согласованным требованиям.");
  // Сравниваем текст с ожидаемым.
}

export async function assertQualityCollapsed(screen) {
  await expect(screen.qualityButton).toHaveAttribute("aria-expanded", "false");
  // Сравниваем значение атрибута.
  await expect(screen.qualityPanel).toBeHidden();
  // Проверяем, что элемент скрыт или удален.
}

export async function assertTestingExpanded(screen) {
  await expect(screen.testingButton).toHaveAttribute("aria-expanded", "true");
  // Сравниваем значение атрибута.
  await expect(screen.testingPanel).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.testingPanel).toHaveText("Тестирование дает команде информацию о рисках, дефектах и готовности продукта к использованию.");
  // Сравниваем текст с ожидаемым.
}

export async function assertTestingCollapsed(screen) {
  await expect(screen.testingButton).toHaveAttribute("aria-expanded", "false");
  // Сравниваем значение атрибута.
  await expect(screen.testingPanel).toBeHidden();
  // Проверяем, что элемент скрыт или удален.
}

export async function assertAutomationExpanded(screen) {
  await expect(screen.automationButton).toHaveAttribute("aria-expanded", "true");
  // Сравниваем значение атрибута.
  await expect(screen.automationPanel).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.automationPanel).toHaveText("Автоматизация полезна для частых, стабильных и повторяемых проверок с понятным ожидаемым результатом.");
  // Сравниваем текст с ожидаемым.
}

export async function assertAutomationCollapsed(screen) {
  await expect(screen.automationButton).toHaveAttribute("aria-expanded", "false");
  // Сравниваем значение атрибута.
  await expect(screen.automationPanel).toBeHidden();
  // Проверяем, что элемент скрыт или удален.
}
