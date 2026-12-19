import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { AccordionPage } from "../pages/accordion_page.js";
// Подключаем локаторы и действия тренажера.
import {
  assertPageOpen,
  assertAutomationExpanded,
  assertQualityCollapsed,
  assertTestingCollapsed,
  assertAutomationCollapsed,
} from "./assertions.js";
// Подключаем только проверки этого теста.

export async function runAutomationCase(page, test) {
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

  await test.step("Шаг 2. Раскрыть \"Когда нужна автоматизация?\"", async () => {
    await screen.toggleAutomation();
    // Выполняем действие из объекта страницы.
    await assertAutomationExpanded(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 2. Раскрыть \"Когда нужна автоматизация?\" - выполнено");
  });

  await test.step("Шаг 3. Проверить остальные разделы", async () => {
    await assertQualityCollapsed(screen);
    // Проверяем результат через assertions.js.
    await assertTestingCollapsed(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 3. Проверить остальные разделы - выполнено");
  });

  await test.step("Шаг 4. Свернуть \"Когда нужна автоматизация?\"", async () => {
    await screen.toggleAutomation();
    // Выполняем действие из объекта страницы.
    await assertAutomationCollapsed(screen);
    // Проверяем результат через assertions.js.
    await page.waitForTimeout(3000);
    // Пауза 3 секунды, чтобы увидеть результат шага в браузере.
    console.log("Шаг 4. Свернуть \"Когда нужна автоматизация?\" - выполнено");
  });
}
