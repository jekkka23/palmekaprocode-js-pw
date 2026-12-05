import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(modal) {
  // После open() флоу передает modal с локаторами из modal_dialogs_page.js.
  await expect(modal.heading).toBeVisible();
  // Ждем видимый h1 через modal.heading из modal_dialogs_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertSmallDialog(modal) {
  // Вызывается из functions_modal_dialogs.js.
  // Функция ждет маленькое окно и проверяет текст внутри него.
  await expect(modal.smallDialog).toBeVisible();
  // Локатор smallDialog приходит из modal_dialogs_page.js. Ждем видимости после showSmall().
  await expect(modal.smallDialog).toContainText("Короткий текст для проверки открытия и закрытия.");
  // В том же разделе ищем ожидаемый фрагмент. Это отличает открывшееся окно от другого окна.
}
// При ошибке флоу укажет "Шаг 2. Проверить маленькое окно".

export async function assertDialogClosed(modal) {
  // Вызывается из functions_modal_dialogs.js.
  // Функция ждет, пока окно после closeSmall() исчезнет или станет скрытым.
  await expect(modal.smallDialog).toBeHidden();
  // Проверяем тот же smallDialog после клика "Закрыть". toBeHidden пройдет для скрытого или отсутствующего
  // элемента.
}
// При ошибке флоу укажет "Шаг 3. Закрыть маленькое окно".
