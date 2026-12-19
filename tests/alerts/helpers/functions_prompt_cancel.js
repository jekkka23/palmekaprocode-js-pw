import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { AlertsPage } from "../pages/alerts_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertPromptCancelResult } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runPromptCancelCase(page, test) {
  const screen = new AlertsPage(page);
  // Создаем объект тренажера для вкладки этого теста.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    await login(page);
    // Входим под учебным аккаунтом.
    await screen.open();
    // Открываем тренажер.
    await assertPageOpen(screen);
    // Проверяем заголовок.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
  });

  await test.step("Шаг 2. Показать prompt и нажать Отмена", async () => {
    await screen.dismissPrompt();
    // Выполняем действие из объекта страницы.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Показать prompt и нажать Отмена - выполнено");
  });

  await test.step("Шаг 3. Проверить результат", async () => {
    await assertPromptCancelResult(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Проверить результат - выполнено");
  });
}
