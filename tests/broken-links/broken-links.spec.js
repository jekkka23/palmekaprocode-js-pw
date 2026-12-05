import { test } from "@playwright/test";
// import с фигурными скобками берет именованный экспорт test из пакета Playwright.
import { runImageCase } from "./helpers/functions_broken_links.js";
// Подключаем флоу рабочего изображения. ./ означает путь от папки этой спеки.
import { runBrokenImageCase } from "./helpers/functions_broken_image.js";
// Подключаем отдельный флоу для проверки битой картинки.
import { runBrokenLinkCase } from "./helpers/functions_broken_link.js";
// Подключаем флоу ссылки. У каждой проверки своя функция.

test.describe("Элементы: битые ресурсы", () => {
// test.describe задает имя группы. Функция после названия регистрирует тесты группы.
  test("изображение загрузилось", async ({ page }) => {
  // test получает имя и функцию запуска. { page } берет вкладку из объекта фикстур Playwright.
    await runImageCase(page, test);
    // async позволяет использовать await. Он ждет Promise флоу до завершения входа и проверки.
  });
  // }) закрывает функцию и вызов первого test().

  test("битое изображение не имеет ширины", async ({ page }) => {
  // Описываем отдельный тест. Playwright выдает ему собственную вкладку через page.
    await runBrokenImageCase(page, test);
    // Передаем вкладку и test во флоу битого изображения. Ждем завершения всех его шагов.
  });
  // Закрываем второй test(). Его можно запустить отдельно по названию.

  test("ссылка ведет на отсутствующую страницу", async ({ page }) => {
  // Третий test() получает свою вкладку. Фигурные скобки вокруг page разбирают объект фикстур.
    await runBrokenLinkCase(page, test);
    // Ждем флоу ссылки. Он подтвердит значение href через ассерт.
  });
  // Закрываем третий test().
});
// Закрываем функцию регистрации и вызов test.describe().
