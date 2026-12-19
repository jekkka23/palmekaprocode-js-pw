import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { BrowserWindowsPage } from "../pages/browser_windows_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertNewTabContent } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runOpenNewTabCase(page, test) {
  const screen = new BrowserWindowsPage(page);
  // Создаем объект тренажера для вкладки этого теста.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    await login(page);
    // Входим под учебным аккаунтом.
    await screen.open();
    // Открываем тренажер.
    await assertPageOpen(screen);
    // Проверяем заголовок тренажера.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
  });

  await test.step("Шаг 2. Открыть новую вкладку", async () => {
    await screen.openNewTab();
    // Нажимаем кнопку "Открыть новую вкладку" и получаем открывшуюся страницу.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Открыть новую вкладку - выполнено");
  });

  await test.step("Шаг 3. Проверить новую вкладку", async () => {
    await assertNewTabContent(screen);
    // Проверяем заголовок и текст открывшейся страницы.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Проверить новую вкладку - выполнено");
  });
}
