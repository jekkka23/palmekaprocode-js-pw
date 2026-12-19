import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { ModalDialogsPage } from "../pages/modal_dialogs_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertSmallDialog, assertSmallClosed } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runSmallModalCase(page, test) {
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

  await test.step("Шаг 2. Открыть маленькое окно", async () => {
    await screen.openSmall();
    // Выполняем действие из объекта страницы.
    await assertSmallDialog(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Открыть маленькое окно - выполнено");
  });

  await test.step("Шаг 3. Закрыть маленькое окно", async () => {
    await screen.closeSmall();
    // Выполняем действие из объекта страницы.
    await assertSmallClosed(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Закрыть маленькое окно - выполнено");
  });
}
