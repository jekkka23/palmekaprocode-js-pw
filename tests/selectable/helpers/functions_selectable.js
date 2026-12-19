import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { SelectablePage } from "../pages/selectable_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertEmptySelection, assertFirstSelected } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runSingleSelectionCase(page, test) {
  const screen = new SelectablePage(page);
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

  await test.step("Шаг 2. Проверить начальное состояние", async () => {
    await assertEmptySelection(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Проверить начальное состояние - выполнено");
  });

  await test.step("Шаг 3. Выбрать Элемент 1", async () => {
    await screen.toggleFirst();
    // Выполняем действие из объекта страницы.
    await assertFirstSelected(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Выбрать Элемент 1 - выполнено");
  });

  await test.step("Шаг 4. Снять Элемент 1", async () => {
    await screen.toggleFirst();
    // Выполняем действие из объекта страницы.
    await assertEmptySelection(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 4. Снять Элемент 1 - выполнено");
  });
}
