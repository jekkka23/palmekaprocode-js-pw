import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { AutoCompletePage } from "../pages/auto_complete_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertTwoColors, assertOnlyRed } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runRemoveColorCase(page, test) {
  const screen = new AutoCompletePage(page);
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

  await test.step("Шаг 2. Выбрать два цвета", async () => {
    await screen.chooseBlue();
    // Выполняем действие из объекта страницы.
    await screen.chooseRed();
    // Выполняем действие из объекта страницы.
    await assertTwoColors(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Выбрать два цвета - выполнено");
  });

  await test.step("Шаг 3. Удалить Синий", async () => {
    await screen.removeBlue();
    // Выполняем действие из объекта страницы.
    await assertOnlyRed(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Удалить Синий - выполнено");
  });
}
