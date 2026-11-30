import { login } from "../../helpers/login.js";
// Берем общий login. Передадим ему вкладку текущего теста, чтобы следующие действия выполнялись после входа.
import { SelectablePage } from "../pages/selectable_page.js";
// Импортируем SelectablePage из модуля после from. Относительный путь отсчитывается от этого файла.
import { assertEmptySelection, assertTwoSelected, assertThirdSelected } from "./assertions.js";
// Импортируем assertEmptySelection, assertTwoSelected, assertThirdSelected из модуля после from. Относительный путь отсчитывается от этого файла.

export async function runSelectableCase(page, test) {
  // Экспортируем runSelectableCase. Функция получает фикстуру из спеки и test для именованных шагов.
  const selection = new SelectablePage(page);
  // new создает объект страницы для page текущего теста. Переменная сохранит его до конца флоу.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    await login(page);
    // Входим под учебным аккаунтом. await дожидается открытия кабинета в этой вкладке.
    await selection.open();
    // Открываем страницу тренажера в той же вкладке, в которой выполнили вход.
    await assertEmptySelection(selection);
    // Вызываем assertEmptySelection из assertions.js. Проверка получит данные именно этой вкладки.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.

  await test.step("Шаг 2. Выбрать два элемента", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    await selection.chooseFirstAndThird();
    // Выбираем первый и третий пункты.
    await assertTwoSelected(selection);
    // Вызываем assertTwoSelected из assertions.js. Проверка получит данные именно этой вкладки.
    console.log("Шаг 2. Выбрать два элемента - выполнено");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.

  await test.step("Шаг 3. Снять первый элемент", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    await selection.removeFirst();
    // Снимаем только первый пункт.
    await assertThirdSelected(selection);
    // Вызываем assertThirdSelected из assertions.js. Проверка получит данные именно этой вкладки.
    console.log("Шаг 3. Снять первый элемент - выполнено");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.
}
// Здесь заканчивается функция runSelectableCase.
