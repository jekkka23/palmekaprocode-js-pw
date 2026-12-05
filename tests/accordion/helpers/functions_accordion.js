import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { AccordionPage } from "../pages/accordion_page.js";
// В accordion_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertInitiallyClosed, assertExpanded, assertCollapsed } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertInitiallyClosed, assertExpanded,
// assertCollapsed.

export async function runAccordionCase(page, test) {
  // Эту функцию вызывает accordion.spec.js. Она получает вкладку page и test для именованных шагов.
  const accordion = new AccordionPage(page);
  // Создаем accordion из вкладки теста. Конструктор AccordionPage в accordion_page.js добавляет локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await accordion.open();
    // Метод open() из accordion_page.js переводит эту же вкладку на тренажер. Затем проверим открытый экран.
    await assertInitiallyClosed(accordion);
    // В assertions.js эта функция проверяет заголовок и свернутое состояние кнопки до первого клика.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 1. Войти и открыть тренажер".
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог появится, когда assertInitiallyClosed() из assertions.js завершится успешно.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Раскрыть раздел", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await accordion.toggleAutomation();
    // Метод ищем в accordion_page.js. Он переключает раздел одним кликом.
    await assertExpanded(accordion);
    // В assertions.js эта функция проверяет true у кнопки и текст панели после первого клика.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 2. Раскрыть раздел".
    console.log("Шаг 2. Раскрыть раздел - выполнено");
    // Лог появится, когда assertExpanded() из assertions.js завершится успешно.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 3. Закрыть раздел", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await accordion.toggleAutomation();
    // Метод ищем в accordion_page.js. Он переключает раздел одним кликом.
    await assertCollapsed(accordion);
    // В assertions.js эта функция проверяет false у кнопки и скрытие панели после повторного клика.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 3. Закрыть раздел".
    console.log("Шаг 3. Закрыть раздел - выполнено");
    // Лог появится, когда assertCollapsed() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в accordion.spec.js.
