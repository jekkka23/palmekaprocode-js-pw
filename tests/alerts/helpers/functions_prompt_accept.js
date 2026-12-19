import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { AlertsPage } from "../pages/alerts_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertPromptAcceptResult } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runPromptAcceptCase(page, test) {
  const screen = new AlertsPage(page);
  // Создаем объект тренажера для вкладки этого теста.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    await login(page);
    // Входим под учебным аккаунтом.
    await screen.open();
    // Открываем тренажер.
    await assertPageOpen(screen);
    // Проверяем заголовок.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
  });

  await test.step("Шаг 2. Показать prompt и ввести имя", async () => {
    await screen.acceptPrompt();
    // Выполняем действие из объекта страницы.
    console.log("Шаг 2. Показать prompt и ввести имя - выполнено");
  });

  await test.step("Шаг 3. Проверить результат", async () => {
    await assertPromptAcceptResult(screen);
    // Проверяем результат через assertions.js.
    console.log("Шаг 3. Проверить результат - выполнено");
  });
}
