import { login } from "../../helpers/login.js";
// Берем общий login. Передадим ему вкладку текущего теста, чтобы следующие действия выполнялись после входа.
import { FilesPage } from "../pages/upload_download_page.js";
// Импортируем FilesPage из модуля после from. Относительный путь отсчитывается от этого файла.
import { assertPageOpen, assertDownloadName } from "./assertions.js";
// Импортируем assertPageOpen, assertDownloadName из модуля после from. Относительный путь отсчитывается от этого файла.

const expectedName = "qa-test-file.txt";
// Это имя браузер должен предложить при сохранении файла.

export async function runDownloadCase(page, test) {
  // Экспортируем runDownloadCase. Функция получает фикстуру из спеки и test для именованных шагов.
  const screen = new FilesPage(page);
  // new создает объект страницы для page текущего теста. Переменная сохранит его до конца флоу.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    await login(page);
    // Входим под учебным аккаунтом. await дожидается открытия кабинета в этой вкладке.
    await screen.open();
    // Открываем страницу тренажера в той же вкладке, в которой выполнили вход.
    await assertPageOpen(screen);
    // Вызываем assertPageOpen из assertions.js. Проверка получит данные именно этой вкладки.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.

  await test.step("Шаг 2. Скачать и проверить имя", async () => {
    // Первый аргумент задает имя шага в отчете. Асинхронная функция после него выполняет действия, а await ждет завершения.
    // async () => передает тело шага в Playwright. При ошибке это название останется в отчете и trace.
    const download = await screen.downloadFile();
    // Получаем Download от метода страницы.
    await assertDownloadName(download, expectedName);
    // Вызываем assertDownloadName из assertions.js. Проверка получит данные именно этой вкладки.
    console.log("Шаг 2. Скачать и проверить имя - выполнено");
    // Выводим результат этого шага в терминал. При ошибке предыдущего await до этой строки выполнение не дойдет.
  });
  // Закрываем функцию шага и вызов test.step.
}
// Здесь заканчивается функция runDownloadCase.
