import { login } from "../../helpers/login.js";
// Путь ../../ ведет из папки флоу в tests. Общая функция входа лежит в tests/helpers/login.js.
import { BrokenResourcesPage } from "../pages/broken_links_page.js";
// В ../pages/broken_links_page.js лежат XPath и метод open(). Оттуда берем класс тренажера.
import { assertPageOpen, assertMissingPath } from "./assertions.js";
// В assertions.js лежат проверки. assertPageOpen нужна для шага входа, assertMissingPath - для шага ресурса.

export async function runBrokenLinkCase(page, test) {
  // Этот флоу вызывает тест битой ссылки из broken-links.spec.js.
  // Он передает свою вкладку page и test, через который здесь создаются шаги отчета.
  const screen = new BrokenResourcesPage(page);
  // Создаем screen из вкладки спеки. Конструктор в broken_links_page.js добавит к ней локаторы.
  // Ниже передадим этот объект ассерту, чтобы он проверил нужный элемент в той же вкладке.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
    // test.step записывает название в отчет. Внутри выполняется вход, переход и проверка заголовка.
    // await ждет Promise всего шага. Следующий шаг начнется после его успешного завершения.
    await login(page);
    // tests/helpers/login.js получает эту вкладку и выполняет вход. await ждет результата входа.
    // Если вход прервется с ошибкой, в отчете она будет внутри первого шага.
    await screen.open();
    // В broken_links_page.js метод open() открывает тренажер в сохраненной вкладке.
    // После await можно проверить, какой экран открылся.
    await assertPageOpen(screen);
    // В assertions.js функция получает screen и через screen.heading проверяет заголовок.
    // Если нужный заголовок не появится, первый шаг остановится на этой проверке.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // Сообщение в терминале означает, что вход завершен, переход выполнен и заголовок найден.
  });
  // Первый шаг закончен. Во втором используем ту же вкладку с открытым тренажером.

  await test.step("Шаг 2. Проверить ресурс", async () => {
    // На этот шаг приходим с открытым тренажером. Читаем адрес из разметки ссылки. Playwright покажет результат отдельно от шага входа.
    await assertMissingPath(screen);
    // screen мы создали выше из вкладки этого теста.
    // В assertions.js функция берет screen.brokenLink и сверяет href с /practice/page-does-not-exist.
    // Если значения различаются, второй шаг покажет ожидаемый и фактический адрес.
    console.log("Шаг 2. Проверить ресурс - выполнено");
    // Этот лог появится после того, как assertions.js подтвердит нужный href.
  });
  // Закрываем шаг проверки ресурса.
}
// Завершаем флоу. После последнего await результат вернется в broken-links.spec.js.
