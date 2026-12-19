import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { ModalDialogsPage } from "../pages/modal_dialogs_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertLargeDialog, assertLargeClosed } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runLargeModalCase(page, test) {
  const screen = new ModalDialogsPage(page);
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

  await test.step("Шаг 2. Открыть большое окно", async () => {
    await screen.openLarge();
    // Выполняем действие из объекта страницы.
    await assertLargeDialog(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Открыть большое окно - выполнено");
  });

  await test.step("Шаг 3. Закрыть большое окно", async () => {
    await screen.closeLarge();
    // Выполняем действие из объекта страницы.
    await assertLargeClosed(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Закрыть большое окно - выполнено");
  });
}
