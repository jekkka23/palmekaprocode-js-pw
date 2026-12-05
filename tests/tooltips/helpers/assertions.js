import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из tooltips_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из tooltips_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertTooltipVisible(screen) {
  // Вызывается из functions_tooltips.js.
  // Функция сверяет данные подсказки и отображение CSS-псевдоэлемента после наведения.
  await expect(screen.wrapper).toHaveAttribute("data-tip", "Подсказка у кнопки");
  // У wrapper читаем data-tip. Этот атрибут задает текст, который CSS выводит в подсказке.
  await expect.poll(() => screen.wrapper.evaluate((node) => getComputedStyle(node, "::after").visibility)).toBe("visible");
  // evaluate читает вычисленный стиль ::after в браузере. expect.poll повторяет чтение до visibility со
  // значением visible.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
