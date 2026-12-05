import { test } from "@playwright/test";
// Из Playwright берем test. В этой спеке он регистрирует тесты, а во флоу создает шаги отчета.
import { runImageCase } from "./helpers/functions_broken_links.js";
// Этот импорт ведет к functions_broken_links.js, где описаны вход и проверка рабочего изображения.
import { runBrokenImageCase } from "./helpers/functions_broken_image.js";
// Этот импорт ведет к functions_broken_image.js, где описаны вход и проверка битого изображения.
import { runBrokenLinkCase } from "./helpers/functions_broken_link.js";
// Этот импорт ведет к functions_broken_link.js, где описаны вход и проверка адреса ссылки.

test.describe("Элементы: битые ресурсы", () => {
  // В терминале "Элементы: битые ресурсы" будет общим названием для трех тестов ниже.
  test("изображение загрузилось", async ({ page }) => {
    // Playwright передает объект фикстур. Запись { page } достает из него вкладку для этого теста.
    // Дальше вкладка пойдет во флоу рабочего изображения.
    await runImageCase(page, test);
    // Передаем page и test в functions_broken_links.js. Там создается screen и вызываются ассерты.
    // await ждет все шаги. Если проверка упадет, в терминале будет имя этого теста и название шага.
  });
  // Закрываем тест рабочего изображения.

  test("битое изображение не имеет ширины", async ({ page }) => {
    // Playwright создает отдельную вкладку для этого теста через ту же фикстуру page.
    await runBrokenImageCase(page, test);
    // Передаем вкладку в functions_broken_image.js. Во втором шаге этот флоу вызовет assertImageBroken().
    // Ошибку сравнения ширины можно будет найти по названию теста и второго шага.
  });
  // Закрываем тест битого изображения. Его можно запустить отдельно по названию.

  test("ссылка ведет на отсутствующую страницу", async ({ page }) => {
    // У теста ссылки своя вкладка page. В ней флоу сам выполнит вход и откроет тренажер.
    await runBrokenLinkCase(page, test);
    // Передаем вкладку в functions_broken_link.js. Во втором шаге он передаст screen в assertMissingPath().
    // Если href отличается, имя этого теста свяжет ошибку в отчете с проверкой адреса.
  });
  // Закрываем тест битой ссылки.
});
// Закрываем группу. В отчете у каждого из трех тестов будет свой результат.
