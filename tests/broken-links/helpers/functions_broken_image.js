import { login } from "../../helpers/login.js";
// import подключает экспорт login. Два ../ поднимают путь из папки флоу до tests.
import { BrokenResourcesPage } from "../pages/broken_links_page.js";
// Один ../ поднимает путь до tests/broken-links. Оттуда берем класс из папки pages.
import { assertPageOpen, assertImageBroken } from "./assertions.js";
// ./ означает текущую папку. Из assertions.js берем проверку экрана и assertImageBroken.

export async function runBrokenImageCase(page, test) {
// export открывает функцию для спеки. page - вкладка теста, test нужен для test.step.
  const screen = new BrokenResourcesPage(page);
  // new вызывает constructor. const закрепляет ссылку на объект страницы в переменной screen.

  await test.step("Шаг 1. Войти и открыть тренажер", async () => {
  // test.step получает имя для отчета и функцию с действиями. async позволяет использовать await внутри.
  // await ждет Promise всего шага. Promise - объект, который хранит будущий результат или ошибку.
    await login(page);
    // await ждет окончания входа перед следующей строкой. При ошибке выполнение шага прервется.
    await screen.open();
    // Метод open() открывает тренажер в той же вкладке. await ждет окончания перехода.
    await assertPageOpen(screen);
    // Передаем screen в ассерт, чтобы проверить заголовок в текущей вкладке.
    console.log("Шаг 1. Войти и открыть тренажер - выполнено");
    // console.log пишет в терминал. До этой строки дойдем после успешной проверки заголовка.
  });
  // }) закрывает функцию с действиями и вызов test.step.

  await test.step("Шаг 2. Проверить ресурс", async () => {
  // Объявляем проверку битой картинки отдельным шагом. Его название будет видно в отчете.
    await assertImageBroken(screen);
    // Ассерт сначала ждет complete, затем сверяет naturalWidth с числом 0.
    console.log("Шаг 2. Проверить ресурс - выполнено");
    // Печатаем результат, когда подтверждена нулевая ширина.
  });
  // Закрываем тело второго шага и вызов test.step.
}
// Закрываем флоу. Его Promise завершится после последнего шага.
