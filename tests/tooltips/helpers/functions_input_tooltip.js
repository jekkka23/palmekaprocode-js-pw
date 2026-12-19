import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { TooltipsPage } from "../pages/tooltips_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertInputTooltip } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runInputTooltipCase(page, test) {
  const screen = new TooltipsPage(page);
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

  await test.step("Шаг 2. Сфокусироваться на поле", async () => {
    await screen.focusInput();
    // Выполняем действие из объекта страницы.
    await assertInputTooltip(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Сфокусироваться на поле - выполнено");
  });
}
