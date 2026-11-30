import { expect } from "@playwright/test";
// Именованный импорт expect нужен для сравнения фактического результата с ожидаемым.

export async function assertPageOpen(modal) {
  // Объявляем assertPageOpen. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(modal.heading).toBeVisible();
  // Проверяем заголовок страницы. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertPageOpen.

export async function assertSmallDialog(modal) {
  // Объявляем assertSmallDialog. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(modal.smallDialog).toBeVisible();
  // Дожидаемся появления нужного диалога. await ждет выполнения условия для локатора до таймаута.
  await expect(modal.smallDialog).toContainText("Короткий текст для проверки открытия и закрытия.");
  // Проверяем содержимое диалога. await ждет выполнения условия для локатора до таймаута.
  // toContainText ищет фрагмент внутри текста выбранного элемента. Остальной текст блока может содержать другие результаты.
}
// Здесь заканчивается функция assertSmallDialog.

export async function assertDialogClosed(modal) {
  // Объявляем assertDialogClosed. async позволяет дождаться действий и вернуть результат вызывающей функции.
  await expect(modal.smallDialog).toBeHidden();
  // Дожидаемся исчезновения окна. await ждет выполнения условия для локатора до таймаута.
}
// Здесь заканчивается функция assertDialogClosed.
