import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { ProgressBarPage } from "../pages/progress_bar_page.js";
// В progress_bar_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertPageOpen, assertProgressStarted, assertProgressReset } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertPageOpen, assertProgressStarted,
// assertProgressReset.

export async function runProgressBarCase(page, test) {
  // Эту функцию вызывает progress-bar.spec.js. Она получает вкладку page и test для именованных шагов.
  const screen = new ProgressBarPage(page);
  // Создаем screen из вкладки теста. Конструктор ProgressBarPage в progress_bar_page.js добавляет локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await screen.open();
    // Метод open() из progress_bar_page.js переводит эту же вкладку на тренажер. Затем проверим открытый экран.
    await assertPageOpen(screen);
    // Передаем объект страницы в assertions.js. Там ждут заголовок через его heading.
    // Если он не появится, первый шаг остановится здесь.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог подтверждает, что вход выполнен и найден заголовок нужного тренажера.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Запустить и дождаться прогресса", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await screen.startProgress();
    // Метод ищем в progress_bar_page.js. Он запускает изменение aria-valuenow.
    await assertProgressStarted(screen);
    // В assertions.js эта функция ждет, чтобы aria-valuenow стало отличаться от нуля после запуска.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 2. Запустить и дождаться прогресса".
    console.log("Шаг 2. Запустить и дождаться прогресса - выполнено");
    // Лог появится, когда assertProgressStarted() из assertions.js завершится успешно.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 3. Сбросить и проверить начало", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await screen.resetProgress();
    // Метод ищем в progress_bar_page.js. Он возвращает полосу и подпись кнопки к начальному состоянию.
    await assertProgressReset(screen);
    // В assertions.js эта функция сверяет ноль у полосы и подпись кнопки после сброса.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 3. Сбросить и проверить начало".
    console.log("Шаг 3. Сбросить и проверить начало - выполнено");
    // Лог появится, когда assertProgressReset() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в progress-bar.spec.js.
