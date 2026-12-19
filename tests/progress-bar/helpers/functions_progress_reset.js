import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { ProgressBarPage } from "../pages/progress_bar_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertProgressStarted, assertProgressReset } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runProgressResetCase(page, test) {
  const screen = new ProgressBarPage(page);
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

  await test.step("Шаг 2. Запустить прогресс", async () => {
    await screen.startProgress();
    // Выполняем действие из объекта страницы.
    await assertProgressStarted(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Запустить прогресс - выполнено");
  });

  await test.step("Шаг 3. Сбросить прогресс", async () => {
    await screen.resetProgress();
    // Выполняем действие из объекта страницы.
    await assertProgressReset(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Сбросить прогресс - выполнено");
  });
}
