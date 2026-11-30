import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertFormOpen(form) {
  // Используем локатор заголовка с готовой страницы текстовых полей.
  await expect(form.heading).toBeVisible();
  // Форма должна открыться после входа. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertFormOpen.

export async function assertDisplayedName(form, expectedName) {
  // Ожидаемое имя передает флоу, чтобы его можно было изменить при разборе.
  await expect(form.result).toContainText(expectedName);
  // Playwright покажет реальный текст и ожидание в списке шагов и trace. await ждет выполнения условия для локатора до таймаута.
  // toContainText ищет фрагмент внутри текста выбранного элемента. Остальной текст блока может содержать другие результаты.
}
// Здесь заканчивается функция assertDisplayedName.
