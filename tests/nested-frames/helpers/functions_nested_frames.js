import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { NestedFramesPage } from "../pages/nested_frames_page.js";
// В nested_frames_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertPageOpen, assertChildFrameContent } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertPageOpen,
// assertChildFrameContent.

export async function runNestedFramesCase(page, test) {
  // Эту функцию вызывает nested-frames.spec.js. Она получает вкладку page и test для именованных шагов.
  const screen = new NestedFramesPage(page);
  // Создаем screen из вкладки теста. Конструктор NestedFramesPage в nested_frames_page.js добавляет локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await screen.open();
    // Метод open() из nested_frames_page.js переводит эту же вкладку на тренажер. Затем проверим открытый
    // экран.
    await assertPageOpen(screen);
    // Передаем объект страницы в assertions.js. Там ждут заголовок через его heading.
    // Если он не появится, первый шаг остановится здесь.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог подтверждает, что вход выполнен и найден заголовок нужного тренажера.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Проверить текст во вложенном фрейме", async () => {
    // Этот шаг берет состояние после предыдущих действий. Имя шага будет видно рядом с ошибкой проверки.
    await assertChildFrameContent(screen);
    // В assertions.js эта функция проверяет наличие внешнего iframe и читает текст из документа дочернего.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 2. Проверить текст во вложенном фрейме".
    console.log("Шаг 2. Проверить текст во вложенном фрейме - выполнено");
    // Лог появится, когда assertChildFrameContent() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в nested-frames.spec.js.
