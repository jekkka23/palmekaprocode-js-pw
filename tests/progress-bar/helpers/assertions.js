import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertProgressStarted(screen) {
  await expect(screen.bar).not.toHaveAttribute("aria-valuenow", "0");
  // Сравниваем значение атрибута.
  await expect(screen.start).toHaveText("Остановить");
  // Сравниваем текст с ожидаемым.
}

export async function assertProgressComplete(screen) {
  await expect(screen.bar).toHaveAttribute("aria-valuenow", "100", { timeout: 15000 });
  // Сравниваем значение атрибута.
  await expect(screen.percent).toHaveText("100%");
  // Сравниваем текст с ожидаемым.
  await expect(screen.start).toHaveText("Готово");
  // Сравниваем текст с ожидаемым.
}

export async function assertProgressStopped(screen) {
  await expect(screen.start).toHaveText("Запустить");
  // Сравниваем текст с ожидаемым.
  const stoppedValue = await screen.bar.getAttribute("aria-valuenow");
  // Запоминаем значение после остановки.
  expect(Number(stoppedValue)).toBeGreaterThan(0);
  // В течение нескольких интервалов счетчика значение не должно измениться.
  await screen.page.waitForTimeout(350);
  await expect(screen.bar).toHaveAttribute("aria-valuenow", stoppedValue);
  // Сравниваем значение атрибута.
}

export async function assertProgressReset(screen) {
  await expect(screen.bar).toHaveAttribute("aria-valuenow", "0");
  // Сравниваем значение атрибута.
  await expect(screen.percent).toHaveText("0%");
  // Сравниваем текст с ожидаемым.
  await expect(screen.start).toHaveText("Запустить");
  // Сравниваем текст с ожидаемым.
}
