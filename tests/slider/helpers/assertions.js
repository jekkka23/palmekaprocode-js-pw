import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из slider_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из slider_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertSliderValue(screen) {
  // Вызывается из functions_slider.js.
  // Функция сверяет внутреннее value ползунка и число, показанное пользователю.
  await expect(screen.range).toHaveValue("1");
  // screen.range читает свойство value у input после Home и одного ArrowRight. Ожидаем строку "1".
  await expect(screen.value).toHaveText("1");
  // screen.value читает видимый текст output. Сверяем, что на странице выведено то же число.
}
// При ошибке флоу укажет "Шаг 3. Проверить результат".
