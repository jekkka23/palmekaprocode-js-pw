import { expect } from "@playwright/test";
// Подключаем expect для проверок Playwright.

export async function assertPageOpen(screen) {
  await expect(screen.heading).toBeVisible();
  // Проверяем заголовок тренажера.
}

export async function assertMenuDestination(screen) {
  await expect(screen.page).toHaveURL(/#menu$/);
  // Сверяем адрес страницы после перехода.
}

export async function assertProductsMenu(screen) {
  await expect(screen.web).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.web).toHaveText("Веб-приложения");
  // Сравниваем текст с ожидаемым.
  await expect(screen.mobile).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.mobile).toHaveText("Мобильные приложения");
  // Сравниваем текст с ожидаемым.
}

export async function assertMobileMenu(screen) {
  await expect(screen.android).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.android).toHaveText("Android");
  // Сравниваем текст с ожидаемым.
  await expect(screen.ios).toBeVisible();
  // Проверяем видимость элемента.
  await expect(screen.ios).toHaveText("iOS");
  // Сравниваем текст с ожидаемым.
}
