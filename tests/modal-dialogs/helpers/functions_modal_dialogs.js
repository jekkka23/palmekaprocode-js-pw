import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { ModalDialogsPage } from "../pages/modal_dialogs_page.js";
// В modal_dialogs_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertPageOpen, assertSmallDialog, assertDialogClosed } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertPageOpen, assertSmallDialog,
// assertDialogClosed.

export async function runModalCase(page, test) {
  // Эту функцию вызывает modal-dialogs.spec.js. Она получает вкладку page и test для именованных шагов.
  const modal = new ModalDialogsPage(page);
  // Создаем modal из вкладки теста. Конструктор ModalDialogsPage в modal_dialogs_page.js добавляет локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await modal.open();
    // Метод open() из modal_dialogs_page.js переводит эту же вкладку на тренажер. Затем проверим открытый
    // экран.
    await assertPageOpen(modal);
    // Передаем объект страницы в assertions.js. Там ждут заголовок через его heading.
    // Если он не появится, первый шаг остановится здесь.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог подтверждает, что вход выполнен и найден заголовок нужного тренажера.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Проверить маленькое окно", async () => {
    // Этот шаг берет состояние после предыдущих действий. Имя шага будет видно рядом с ошибкой проверки.
    await modal.showSmall();
    // Метод ищем в modal_dialogs_page.js. Он нажимает кнопку открытия и передает окно проверке видимости.
    await assertSmallDialog(modal);
    // В assertions.js эта функция ждет маленькое окно и проверяет текст внутри него.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 2. Проверить маленькое окно".
    console.log("Шаг 2. Проверить маленькое окно - выполнено");
    // Лог появится, когда assertSmallDialog() из assertions.js завершится успешно.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 3. Закрыть маленькое окно", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await modal.closeSmall();
    // Метод ищем в modal_dialogs_page.js. Он нажимает "Закрыть" внутри окна.
    await assertDialogClosed(modal);
    // В assertions.js эта функция ждет, пока окно после closeSmall() исчезнет или станет скрытым.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 3. Закрыть маленькое окно".
    console.log("Шаг 3. Закрыть маленькое окно - выполнено");
    // Лог появится, когда assertDialogClosed() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в modal-dialogs.spec.js.
