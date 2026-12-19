import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем, что тренажер открыт.
}

export async function assertNewTabContent(screen) {
  await expect(screen.newTabHeading).toHaveText("Новая вкладка");
  // Проверяем заголовок новой вкладки.
  await expect(screen.newTabText).toHaveText("Это отдельная страница для проверки переключения вкладок.");
  // Сравниваем текст вкладки целиком.
}

export async function assertNewWindowContent(screen) {
  await expect(screen.newWindowHeading).toHaveText("Новое окно");
  // Проверяем заголовок нового окна.
  await expect(screen.newWindowText).toHaveText("Проверьте размер, заголовок и возврат в исходное окно.");
  // Сравниваем текст окна целиком.
}

export async function assertMessageContent(screen) {
  await expect(screen.messageHeading).toHaveText("Учебное сообщение");
  // Проверяем заголовок сообщения.
  await expect(screen.messageText).toHaveText("Автотест должен найти этот текст в новом контексте браузера.");
  // Сравниваем текст сообщения целиком.
}
