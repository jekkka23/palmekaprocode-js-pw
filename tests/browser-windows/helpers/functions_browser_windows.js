import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { BrowserWindowsPage } from "../pages/browser_windows_page.js";
// В browser_windows_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertPageOpen, assertPopupContent } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertPageOpen, assertPopupContent.

export async function runBrowserWindowsCase(page, test) {
  // Эту функцию вызывает browser-windows.spec.js. Она получает вкладку page и test для именованных шагов.
  const screen = new BrowserWindowsPage(page);
  // Создаем screen из вкладки теста. Конструктор BrowserWindowsPage в browser_windows_page.js добавляет
  // локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await screen.open();
    // Метод open() из browser_windows_page.js переводит эту же вкладку на тренажер. Затем проверим открытый
    // экран.
    await assertPageOpen(screen);
    // Передаем объект страницы в assertions.js. Там ждут заголовок через его heading.
    // Если он не появится, первый шаг остановится здесь.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог подтверждает, что вход выполнен и найден заголовок нужного тренажера.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Открыть дочернюю вкладку", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await screen.openNewTab();
    // Метод ищем в browser_windows_page.js. Он открывает popup и сохраняет локаторы внутри новой вкладки.
    console.log("Шаг 2. Открыть дочернюю вкладку - выполнено");
    // Лог появится после завершения openNewTab(). Результат действия проверяет отдельный ассерт.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 3. Проверить результат", async () => {
    // Этот шаг берет состояние после предыдущих действий. Имя шага будет видно рядом с ошибкой проверки.
    await assertPopupContent(screen);
    // В assertions.js эта функция проверяет заголовок и абзац через локаторы, созданные в popup.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 3. Проверить результат".
    console.log("Шаг 3. Проверить результат - выполнено");
    // Лог появится, когда assertPopupContent() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в browser-windows.spec.js.
