import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { SelectablePage } from "../pages/selectable_page.js";
// В selectable_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertEmptySelection, assertTwoSelected, assertThirdSelected } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertEmptySelection,
// assertTwoSelected, assertThirdSelected.

export async function runSelectableCase(page, test) {
  // Эту функцию вызывает selectable.spec.js. Она получает вкладку page и test для именованных шагов.
  const selection = new SelectablePage(page);
  // Создаем selection из вкладки теста. Конструктор SelectablePage в selectable_page.js добавляет локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await selection.open();
    // Метод open() из selectable_page.js переводит эту же вкладку на тренажер. Затем проверим открытый экран.
    await assertEmptySelection(selection);
    // В assertions.js эта функция подтверждает, что тренажер открыт и до кликов никакие элементы не выбраны.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 1. Войти и открыть тренажер".
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог появится, когда assertEmptySelection() из assertions.js завершится успешно.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Выбрать два элемента", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await selection.chooseFirstAndThird();
    // Метод ищем в selectable_page.js. Он последовательно выбирает первую и третью кнопки.
    await assertTwoSelected(selection);
    // В assertions.js эта функция сверяет состояния двух кнопок и итог "1, 3".
    // Если ассерт упадет, ошибку ищем внутри "Шаг 2. Выбрать два элемента".
    console.log("Шаг 2. Выбрать два элемента - выполнено");
    // Лог появится, когда assertTwoSelected() из assertions.js завершится успешно.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 3. Снять первый элемент", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await selection.removeFirst();
    // Метод ищем в selectable_page.js. Он снимает первый выбор, сохраняя третий.
    await assertThirdSelected(selection);
    // В assertions.js эта функция после повторного клика подтверждает, что снят выбор первого и остался третий.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 3. Снять первый элемент".
    console.log("Шаг 3. Снять первый элемент - выполнено");
    // Лог появится, когда assertThirdSelected() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в selectable.spec.js.
