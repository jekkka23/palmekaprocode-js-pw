import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { SelectMenuPage } from "../pages/select_menu_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertValue } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runValueSelectCase(page, test) {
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

  await test.step("Шаг 2. Выбрать \"Группа 1, вариант B\"", async () => {
    await screen.selectValue();
    // Выполняем действие из объекта страницы.
    await assertValue(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Выбрать \"Группа 1, вариант B\" - выполнено");
  });
}
