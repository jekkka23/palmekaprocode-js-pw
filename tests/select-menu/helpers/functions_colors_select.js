import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { SelectMenuPage } from "../pages/select_menu_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertColors, assertOnlyBlue } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runColorsSelectCase(page, test) {
  const screen = new SelectMenuPage(page);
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

  await test.step("Шаг 2. Выбрать Красный и Синий", async () => {
    await screen.selectColors();
    // Выполняем действие из объекта страницы.
    await assertColors(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Выбрать Красный и Синий - выполнено");
  });

  await test.step("Шаг 3. Снять Красный", async () => {
    await screen.removeRed();
    // Выполняем действие из объекта страницы.
    await assertOnlyBlue(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Снять Красный - выполнено");
  });
}
