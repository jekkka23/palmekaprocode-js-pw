import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { AccordionPage } from "../pages/accordion_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertQualityExpanded, assertQualityCollapsed } from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runQualityCase(page, test) {
  const screen = new AccordionPage(page);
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

  await test.step("Шаг 2. Проверить открытый раздел", async () => {
    await assertQualityExpanded(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Проверить открытый раздел - выполнено");
  });

  await test.step("Шаг 3. Свернуть \"Что такое качество?\"", async () => {
    await screen.toggleQuality();
    // Выполняем действие из объекта страницы.
    await assertQualityCollapsed(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Свернуть \"Что такое качество?\" - выполнено");
  });

  await test.step("Шаг 4. Раскрыть \"Что такое качество?\"", async () => {
    await screen.toggleQuality();
    // Выполняем действие из объекта страницы.
    await assertQualityExpanded(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 4. Раскрыть \"Что такое качество?\" - выполнено");
  });
}
