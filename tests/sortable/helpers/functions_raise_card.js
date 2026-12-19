import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { SortablePage } from "../pages/sortable_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertBoundaries, assertSwappedOrder } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runRaiseCardCase(page, test) {
  const screen = new SortablePage(page);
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

  await test.step("Шаг 2. Проверить границы", async () => {
    await assertBoundaries(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Проверить границы - выполнено");
  });

  await test.step("Шаг 3. Поднять Два", async () => {
    await screen.raiseSecondCard();
    // Выполняем действие из объекта страницы.
    await assertSwappedOrder(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Поднять Два - выполнено");
  });
}
