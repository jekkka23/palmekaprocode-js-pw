import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertAlertResult(screen) {
  expect(screen.dialog.type()).toBe("alert");
  // Проверяем тип диалога.
  expect(screen.dialog.message()).toBe("Обычное уведомление");
  // Проверяем сообщение диалога.
  await expect(screen.result).toHaveText("Обычное уведомление закрыто");
  // Сравниваем текст с ожидаемым.
}

export async function assertDelayedAlertResult(screen) {
  expect(screen.dialog.type()).toBe("alert");
  // Проверяем тип диалога.
  expect(screen.dialog.message()).toBe("Прошло 5 секунд");
  // Проверяем сообщение диалога.
  await expect(screen.result).toHaveText("Отложенное уведомление закрыто");
  // Сравниваем текст с ожидаемым.
}

export async function assertConfirmAcceptResult(screen) {
  expect(screen.dialog.type()).toBe("confirm");
  // Проверяем тип диалога.
  expect(screen.dialog.message()).toBe("Продолжить проверку?");
  // Проверяем сообщение диалога.
  await expect(screen.result).toHaveText("Нажата кнопка ОК");
  // Сравниваем текст с ожидаемым.
}

export async function assertConfirmCancelResult(screen) {
  expect(screen.dialog.type()).toBe("confirm");
  // Проверяем тип диалога.
  expect(screen.dialog.message()).toBe("Продолжить проверку?");
  // Проверяем сообщение диалога.
  await expect(screen.result).toHaveText("Нажата кнопка Отмена");
  // Сравниваем текст с ожидаемым.
}

export async function assertPromptAcceptResult(screen) {
  expect(screen.dialog.type()).toBe("prompt");
  // Проверяем тип диалога.
  expect(screen.dialog.message()).toBe("Введите имя для отчета");
  // Проверяем сообщение диалога.
  expect(screen.dialog.defaultValue()).toBe("Тестировщик");
  // Проверяем начальный текст поля prompt.
  await expect(screen.result).toHaveText("Введено: Мария");
  // Сравниваем текст с ожидаемым.
}

export async function assertPromptCancelResult(screen) {
  expect(screen.dialog.type()).toBe("prompt");
  // Проверяем тип диалога.
  expect(screen.dialog.message()).toBe("Введите имя для отчета");
  // Проверяем сообщение диалога.
  expect(screen.dialog.defaultValue()).toBe("Тестировщик");
  // Проверяем начальный текст поля prompt.
  await expect(screen.result).toHaveText("Ввод отменен");
  // Сравниваем текст с ожидаемым.
}
