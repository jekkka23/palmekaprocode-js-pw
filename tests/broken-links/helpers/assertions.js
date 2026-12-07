import { expect } from "@playwright/test";
// Из пакета Playwright импортируем expect.
// В каждой проверке передаем ему локатор и задаем ожидаемое состояние.

export async function assertPageOpen(screen) {
  // Все три флоу вызывают эту функцию после screen.open().
  // screen - объект BrokenResourcesPage, в котором уже сохранен локатор heading.
  await expect(screen.heading).toBeVisible();
  // Playwright ищет h1 по XPath из broken_links_page.js и ждет его видимости.
  // Если заголовок так и не появится, этот ассерт остановит "Шаг 1. Войти и открыть тренажер".
}
// После успешной проверки флоу напечатает, что тренажер открыт.

export async function assertImageLoaded(screen) {
  // Сюда приходит screen из functions_broken_links.js на шаге проверки рабочего изображения.
  await expect(screen.validImage).toHaveJSProperty("complete", true);
  // Берем screen.validImage, то есть img с id "valid-image" из broken_links_page.js.
  // complete становится true после попытки загрузки. Затем читаем ширину, чтобы проверить ее результат.
  //toHaveJSProperty проверяет JavaScript-свойство элемента. первый аргумент - имя свойства, второй - ожидаемое значение.

  await expect.poll(() => screen.validImage.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  // evaluate получает найденный img и читает naturalWidth прямо в браузере.
  // expect.poll заново вызывает эту функцию, пока не получит значение больше нуля или не выйдет таймаут.
  // Если ширина останется нулевой, в "Шаг 2. Проверить ресурс" будет видно, какой ассерт не прошел.
}
// Когда обе проверки пройдут, флоу напечатает, что ресурс проверен.

export async function assertImageBroken(screen) {
  // Сюда приходит screen из functions_broken_image.js на втором шаге.
  // В screen.brokenImage лежит локатор нужного img из broken_links_page.js.

  await expect(screen.brokenImage).toHaveJSProperty("complete", true);
  // Playwright берет у img свойство complete. true значит, что попытка загрузки закончилась.
  // Оно будет true и при успешной загрузке, и если браузер не смог получить файл.
  // await ждет результата проверки перед чтением ширины.

  await expect(screen.brokenImage).toHaveJSProperty("naturalWidth", 0);
  // Теперь у того же img читаем naturalWidth - естественную ширину картинки.
  // Если файл не загрузился, naturalWidth равно 0 даже у тега с заданной шириной 640 пикселей.
  // Если Playwright прочитает другое число, в ошибке второго шага будут ожидаемая и фактическая ширина.
}
// После успешного сравнения с нулем выполнение вернется во флоу битого изображения.


export async function assertMissingPath(screen) {
  // Эту функцию вызывает functions_broken_link.js. screen приносит локатор ссылки из файла страницы.
  await expect(screen.brokenLink).toHaveAttribute("href", "/practice/page-does-not-exist");
  // По screen.brokenLink Playwright находит ссылку и читает href из HTML.
  // Сравнивает с указанным здесь путем. Если значение отличается, в ошибке будут оба адреса.
}
// При совпадении адреса флоу завершит второй шаг проверки ссылки.
