import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { FramesPage } from "../pages/frames_page.js";
// В frames_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertPageOpen, assertFrameContent } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertPageOpen, assertFrameContent.

export async function runFramesCase(page, test) {
  // Эту функцию вызывает frames.spec.js. Она получает вкладку page и test для именованных шагов.
  const screen = new FramesPage(page);
  // Создаем screen из вкладки теста. Конструктор FramesPage в frames_page.js добавляет локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await screen.open();
    // Метод open() из frames_page.js переводит эту же вкладку на тренажер. Затем проверим открытый экран.
    await assertPageOpen(screen);
    // Передаем объект страницы в assertions.js. Там ждут заголовок через его heading.
    // Если он не появится, первый шаг остановится здесь.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог подтверждает, что вход выполнен и найден заголовок нужного тренажера.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Проверить содержимое фрейма", async () => {
    // Этот шаг берет состояние после предыдущих действий. Имя шага будет видно рядом с ошибкой проверки.
    await assertFrameContent(screen);
    // В assertions.js эта функция проверяет количество внешних iframe и заголовок внутри выбранного фрейма.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 2. Проверить содержимое фрейма".
    console.log("Шаг 2. Проверить содержимое фрейма - выполнено");
    // Лог появится, когда assertFrameContent() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в frames.spec.js.
