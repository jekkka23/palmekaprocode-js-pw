import { login } from "../../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { BrowserWindowsPage } from "../pages/browser_windows_page.js";
// Подключаем локаторы и действия тренажера.
import { assertPageOpen, assertNewTabContent, assertNewWindowContent, assertMessageContent } from "./assertions.js";
// Подключаем проверки тренажера и трех открываемых страниц.

export async function runOpenNewTabCase(page, test) {
  const screen = new BrowserWindowsPage(page);
  // Создаем объект тренажера для вкладки этого теста.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    await login(page);
    // Входим под учебным аккаунтом.
    await screen.open();
    // Открываем тренажер.
    await assertPageOpen(screen);
    // Проверяем заголовок тренажера.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
  });

  await test.step("Шаг 2. Открыть новую вкладку", async () => {
    await screen.openNewTab();
    // Нажимаем кнопку "Открыть новую вкладку" и получаем открывшуюся страницу.
    console.log("Шаг 2. Открыть новую вкладку - выполнено");
  });

  await test.step("Шаг 3. Проверить новую вкладку", async () => {
    await assertNewTabContent(screen);
    // Проверяем заголовок и текст открывшейся страницы.
    console.log("Шаг 3. Проверить новую вкладку - выполнено");
  });
}

export async function runOpenNewWindowCase(page, test) {
  const screen = new BrowserWindowsPage(page);
  // Создаем объект тренажера для вкладки этого теста.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    await login(page);
    // Входим под учебным аккаунтом.
    await screen.open();
    // Открываем тренажер.
    await assertPageOpen(screen);
    // Проверяем заголовок тренажера.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
  });

  await test.step("Шаг 2. Открыть новое окно", async () => {
    await screen.openNewWindow();
    // Нажимаем кнопку "Открыть новое окно" и получаем открывшуюся страницу.
    console.log("Шаг 2. Открыть новое окно - выполнено");
  });

  await test.step("Шаг 3. Проверить новое окно", async () => {
    await assertNewWindowContent(screen);
    // Проверяем заголовок и текст открывшейся страницы.
    console.log("Шаг 3. Проверить новое окно - выполнено");
  });
}

export async function runOpenMessageCase(page, test) {
  const screen = new BrowserWindowsPage(page);
  // Создаем объект тренажера для вкладки этого теста.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    await login(page);
    // Входим под учебным аккаунтом.
    await screen.open();
    // Открываем тренажер.
    await assertPageOpen(screen);
    // Проверяем заголовок тренажера.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
  });

  await test.step("Шаг 2. Открыть сообщение", async () => {
    await screen.openMessage();
    // Нажимаем кнопку "Открыть сообщение" и получаем открывшуюся страницу.
    console.log("Шаг 2. Открыть сообщение - выполнено");
  });

  await test.step("Шаг 3. Проверить сообщение", async () => {
    await assertMessageContent(screen);
    // Проверяем заголовок и текст открывшейся страницы.
    console.log("Шаг 3. Проверить сообщение - выполнено");
  });
}
