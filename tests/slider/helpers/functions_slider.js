import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { SliderPage } from "../pages/slider_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertSliderValue } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runSliderStepCase(page, test) {
  const screen = new SliderPage(page);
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

  await test.step("Шаг 2. Увеличить значение", async () => {
    await screen.setMinimum();
    // Выполняем действие из объекта страницы.
    await screen.increase();
    // Выполняем действие из объекта страницы.
    await assertSliderValue(screen, "1");
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Увеличить значение - выполнено");
  });

  await test.step("Шаг 3. Уменьшить значение", async () => {
    await screen.decrease();
    // Выполняем действие из объекта страницы.
    await assertSliderValue(screen, "0");
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Уменьшить значение - выполнено");
  });
}
