import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { MenuPage } from "../pages/menu_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertMobileMenu, assertMenuDestination } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runAndroidMenuCase(page, test) {
  const screen = new MenuPage(page);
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

  await test.step("Шаг 2. Раскрыть \"Мобильные приложения\"", async () => {
    await screen.openMobileMenu();
    // Выполняем действие из объекта страницы.
    await assertMobileMenu(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Раскрыть \"Мобильные приложения\" - выполнено");
  });

  await test.step("Шаг 3. Нажать Android", async () => {
    await screen.openAndroid();
    // Выполняем действие из объекта страницы.
    await assertMenuDestination(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Нажать Android - выполнено");
  });
}
