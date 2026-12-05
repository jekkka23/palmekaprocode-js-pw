import { login } from "../../helpers/login.js";
// Общий вход лежит в tests/helpers/login.js. Флоу отдаст ему вкладку из спеки.
import { SelectMenuPage } from "../pages/select_menu_page.js";
// В select_menu_page.js находятся локаторы и действия. Импортируем класс, чтобы связать их с вкладкой.
import { assertPageOpen, assertSelectedOptions } from "./assertions.js";
// В assertions.js лежат проверки для шагов этого флоу. Здесь подключаем assertPageOpen, assertSelectedOptions.

const values = {"value": "group-two", "role": "mentor", "colors": ["Красный", "Синий"]};
// Две строки задают одиночные варианты, массив задает цвета. Ассерт сравнит выбор с тем же объектом.

export async function runSelectMenuCase(page, test) {
  // Эту функцию вызывает select-menu.spec.js. Она получает вкладку page и test для именованных шагов.
  const screen = new SelectMenuPage(page);
  // Создаем screen из вкладки теста. Конструктор SelectMenuPage в select_menu_page.js добавляет локаторы.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // Playwright объединяет вход и открытие экрана под одним названием в отчете.
    // Внешний await дожидается завершения всего шага.
    await login(page);
    // В tests/helpers/login.js выполняется вход во вкладке из спеки. await ждет, пока откроется кабинет.
    await screen.open();
    // Метод open() из select_menu_page.js переводит эту же вкладку на тренажер. Затем проверим открытый экран.
    await assertPageOpen(screen);
    // Передаем объект страницы в assertions.js. Там ждут заголовок через его heading.
    // Если он не появится, первый шаг остановится здесь.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Лог подтверждает, что вход выполнен и найден заголовок нужного тренажера.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 2. Выбрать значения трех списков", async () => {
    // В отчете это действие видно отдельно от входа. Следующие строки выполняются внутри этого шага.
    await screen.selectOptions(values);
    // Метод ищем в select_menu_page.js. Он подставляет values в три селекта.
    console.log("Шаг 2. Выбрать значения трех списков - выполнено");
    // Лог появится после завершения selectOptions(). Результат действия проверяет отдельный ассерт.
  });
  // Закрываем шаг. Дальше флоу продолжит работу в этой же вкладке.

  await test.step("Шаг 3. Проверить результат", async () => {
    // Этот шаг берет состояние после предыдущих действий. Имя шага будет видно рядом с ошибкой проверки.
    await assertSelectedOptions(screen, values);
    // В assertions.js эта функция сверяет значения двух одиночных списков, массив цветов и текст результата.
    // Если ассерт упадет, ошибку ищем внутри "Шаг 3. Проверить результат".
    console.log("Шаг 3. Проверить результат - выполнено");
    // Лог появится, когда assertSelectedOptions() из assertions.js завершится успешно.
  });
  // Закрываем последний шаг проверки.
}
// Завершаем флоу. После успешных шагов управление возвращается в select-menu.spec.js.
