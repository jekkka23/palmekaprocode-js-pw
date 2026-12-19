import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { FramesPage } from "../pages/frames_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertLargeFrame } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runLargeFrameCase(page, test) {
  const screen = new FramesPage(page);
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

  await test.step("Шаг 2. Проверить большой iframe", async () => {
    await assertLargeFrame(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Проверить большой iframe - выполнено");
  });
}
