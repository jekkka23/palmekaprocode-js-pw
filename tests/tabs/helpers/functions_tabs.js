import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { TabsPage } from "../pages/tabs_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertOriginPanel, assertWhatPanel } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runWhatTabCase(page, test) {
  const screen = new TabsPage(page);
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

  await test.step("Шаг 2. Перейти на вкладку \"Откуда\"", async () => {
    await screen.openOrigin();
    // Выполняем действие из объекта страницы.
    await assertOriginPanel(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Перейти на вкладку \"Откуда\" - выполнено");
  });

  await test.step("Шаг 3. Открыть вкладку \"Что\"", async () => {
    await screen.openWhat();
    // Выполняем действие из объекта страницы.
    await assertWhatPanel(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Открыть вкладку \"Что\" - выполнено");
  });
}
