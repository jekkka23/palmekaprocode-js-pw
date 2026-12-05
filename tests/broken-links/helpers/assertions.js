import { expect } from "@playwright/test";
// В фигурных скобках импортируем именованный экспорт expect из Playwright.
// expect дает ассерты, которые сравнивают фактическое состояние с ожидаемым.

export async function assertPageOpen(screen) {
  // export позволяет вызвать эту проверку из любого флоу тренажера.
  // screen - объект страницы. В нем уже есть локатор нужного заголовка.
  await expect(screen.heading).toBeVisible();
  // toBeVisible ждет, пока элемент заголовка станет видимым.
  // await приостанавливает функцию до результата. Если время ожидания выйдет, шаг упадет здесь.
  // Так в отчете будет видно, что тест остановился на заголовке до проверки ресурса.
}
// Закрываем проверку открытого экрана.

export async function assertImageLoaded(screen) {
  // У рабочего изображения проверяем итог загрузки в два приема.
  // Сначала ждем завершения попытки. Затем проверяем, что браузер получил картинку.
  await expect(screen.validImage).toHaveJSProperty("complete", true);
  // toHaveJSProperty читает свойство найденного DOM-элемента и сравнивает его с true.
  // Когда complete стало true, попытка загрузки завершилась. Успех определим по ширине.

  await expect.poll(() => screen.validImage.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  // evaluate передает тег img в функцию, которая работает в браузере и читает naturalWidth.
  // expect.poll повторяет чтение до таймаута. Условие toBeGreaterThan(0) проверяет ширину больше нуля.
  // Положительная ширина означает, что у браузера есть данные о размере изображения.
}
// Закрываем проверку рабочего изображения.

export async function assertImageBroken(screen) {
  // screen - объект страницы. В screen.brokenImage лежит локатор нужного тега img.
  // async позволяет внутри функции использовать await.

  await expect(screen.brokenImage).toHaveJSProperty("complete", true);
  // complete - свойство картинки в браузере. true значит, что попытка загрузки закончилась.
  // Оно будет true и при успешной загрузке, и если браузер не смог получить файл.
  // Playwright повторяет проверку до таймаута. await ждет ее результата перед следующей строкой.

  await expect(screen.brokenImage).toHaveJSProperty("naturalWidth", 0);
  // naturalWidth - ширина самой картинки в пикселях.
  // Верстка может выделить под img 640 пикселей, а naturalWidth будет 0, если файл не загрузился.
  // Проверяем ширину после complete, потому что во время загрузки она тоже может быть 0.
}
// Закрываем проверку битой картинки.

export async function assertMissingPath(screen) {
  // В screen.brokenLink лежит локатор ссылки. Через него читаем адрес из разметки.
  await expect(screen.brokenLink).toHaveAttribute("href", "/practice/page-does-not-exist");
  // У toHaveAttribute первый аргумент - имя атрибута href, второй - ожидаемая строка.
  // Playwright сравнит путь со значением в HTML. Тест остается на тренажере.
}
// Закрываем проверку адреса ссылки.
