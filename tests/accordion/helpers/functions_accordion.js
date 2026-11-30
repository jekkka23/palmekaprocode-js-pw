import { login } from "../../helpers/login.js";
// Берем общий login. Передадим ему вкладку текущего теста, чтобы следующие действия выполнялись после входа.
import { AccordionPage } from "../pages/accordion_page.js";
// Импортируем AccordionPage из модуля после from. Относительный путь отсчитывается от этого файла.
import { assertInitiallyClosed, assertExpanded, assertCollapsed } from "./assertions.js";
// Импортируем assertInitiallyClosed, assertExpanded, assertCollapsed из модуля после from. Относительный путь отсчитывается от этого файла.

export async function runAccordionCase(page, test) {
  // Экспортируем runAccordionCase. Функция получает фикстуру из спеки и test для именованных шагов.
  const accordion = new AccordionPage(page);
  // new создает объект страницы для page текущего теста. Переменная сохранит его до конца флоу.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    await login(page);
    // Входим под учебным аккаунтом. await дожидается открытия кабинета в этой вкладке.
    await accordion.open();
    // Открываем страницу тренажера в той же вкладке, в которой выполнили вход.
    await assertInitiallyClosed(accordion);
    // Вызываем assertInitiallyClosed из assertions.js. Проверка получит данные именно этой вкладки.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.

  await test.step("Шаг 2. Раскрыть раздел", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    await accordion.toggleAutomation();
    // Нажимаем ту же кнопку еще раз.
    await assertExpanded(accordion);
    // Вызываем assertExpanded из assertions.js. Проверка получит данные именно этой вкладки.
    console.log("Шаг 2. Раскрыть раздел - выполнено");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.

  await test.step("Шаг 3. Закрыть раздел", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    await accordion.toggleAutomation();
    // Нажимаем ту же кнопку еще раз.
    await assertCollapsed(accordion);
    // Вызываем assertCollapsed из assertions.js. Проверка получит данные именно этой вкладки.
    console.log("Шаг 3. Закрыть раздел - выполнено");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.
}
// Здесь заканчивается функция runAccordionCase.
