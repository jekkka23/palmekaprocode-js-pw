import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { FilesPage } from "../pages/upload_download_page.js";
// В upload_download_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertPageOpen, assertDownloadName } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertPageOpen, assertDownloadName.

const expectedName = "qa-test-file.txt";
// Это ожидаемое имя из упражнения. Фактическое имя позже даст объект Download.

export async function runDownloadCase(page, test) {
  // Эту функцию вызывает upload-download.spec.js. Она получает вкладку page и test для именованных шагов.
  const screen = new FilesPage(page);
  // Создаем screen из вкладки теста. Конструктор FilesPage в upload_download_page.js добавляет локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await screen.open();
    // Метод open() из upload_download_page.js переводит эту же вкладку на тренажер. Затем проверим открытый
    // экран.
    await assertPageOpen(screen);
    // Передаем объект страницы в assertions.js. Там ждут заголовок через его heading.
    // Если он не появится, первый шаг остановится здесь.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог подтверждает, что вход выполнен и найден заголовок нужного тренажера.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Скачать и проверить имя", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    const download = await screen.downloadFile();
    // downloadFile() из upload_download_page.js ждет событие скачивания.
    // Объект Download передаем в следующую строку, чтобы сравнить имя.
    await assertDownloadName(download, expectedName);
    // В assertions.js эта функция сравнивает имя из события download с expectedName, заданным во флоу.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 2. Скачать и проверить имя".
    console.log("Шаг 2. Скачать и проверить имя - выполнено");
    // Лог появится, когда assertDownloadName() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в upload-download.spec.js.
