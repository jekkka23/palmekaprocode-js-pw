import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertInitiallyClosed(accordion) {
  // Вызывается из functions_accordion.js.
  // Функция проверяет заголовок и свернутое состояние кнопки до первого клика.
  await expect(accordion.heading).toBeVisible();
  // heading из accordion_page.js подтверждает, что открыли правильный тренажер.
  await expect(accordion.button).toHaveAttribute("aria-expanded", "false");
  // До первого клика читаем aria-expanded кнопки. Значение false означает свернутый раздел.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertExpanded(accordion) {
  // Вызывается из functions_accordion.js.
  // Функция проверяет true у кнопки и текст панели после первого клика.
  await expect(accordion.button).toHaveAttribute("aria-expanded", "true");
  // У той же кнопки после клика должно быть aria-expanded со значением true.
  await expect(accordion.panel).toContainText("Автоматизация полезна");
  // Из panel читаем текст раскрытой части. Ожидаемый фрагмент подтверждает, что раскрыт нужный раздел.
}
// При ошибке флоу укажет "Шаг 2. Раскрыть раздел".

export async function assertCollapsed(accordion) {
  // Вызывается из functions_accordion.js.
  // Функция проверяет false у кнопки и скрытие панели после повторного клика.
  await expect(accordion.button).toHaveAttribute("aria-expanded", "false");
  // Повторный клик должен вернуть aria-expanded к false.
  await expect(accordion.panel).toBeHidden();
  // По локатору panel ждем, пока содержимое снова станет скрытым.
}
// При ошибке флоу укажет "Шаг 3. Закрыть раздел".
