import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { DraggablePage } from "../pages/draggable_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertInitialPosition, assertMovedPosition } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runMoveBoxCase(page, test) {
  const screen = new DraggablePage(page);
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

  await test.step("Шаг 2. Проверить начальные координаты", async () => {
    await assertInitialPosition(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Проверить начальные координаты - выполнено");
  });

  await test.step("Шаг 3. Переместить блок", async () => {
    await screen.moveBox(114, 79);
    // Выполняем действие из объекта страницы.
    await assertMovedPosition(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Переместить блок - выполнено");
  });
}
