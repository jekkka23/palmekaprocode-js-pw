import { expect } from "@playwright/test";
// import с фигурными скобками берет именованный экспорт. expect нужен для ассертов Playwright.

export async function assertPageOpen(screen) {
// export делает функцию доступной флоу. screen - объект страницы с ее локаторами.
  await expect(screen.heading).toBeVisible();
  // toBeVisible ждет видимости заголовка до таймаута.
  // await приостанавливает функцию до результата проверки. При ошибке шаг падает.
}
// Закрываем функцию проверки открытого экрана.

export async function assertImageLoaded(screen) {
// async-функция возвращает Promise. Во флоу ее можно вызвать с await.
  await expect(screen.validImage).toHaveJSProperty("complete", true);
  // toHaveJSProperty читает свойство DOM. complete равно true, когда попытка загрузки закончилась.
  await expect.poll(() => screen.validImage.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
  // evaluate читает naturalWidth в браузере. Это естественная ширина изображения.
  // expect.poll повторяет чтение до тех пор, пока ширина не станет больше 0 или не истечет таймаут.
}
// Закрываем проверку рабочего изображения.

export async function assertImageBroken(screen) {
// screen содержит отдельный локатор для битой картинки. Передаем его в ассерты ниже.
  await expect(screen.brokenImage).toHaveJSProperty("complete", true);
  // У битой картинки complete тоже становится true. Браузер уже закончил попытку загрузки.
  await expect(screen.brokenImage).toHaveJSProperty("naturalWidth", 0);
  // naturalWidth равно 0, если браузер не получил данные о ширине картинки.
}
// Закрываем проверку битой картинки.

export async function assertMissingPath(screen) {
// Эта функция получает тот же объект страницы. Локатор ссылки лежит в screen.brokenLink.
  await expect(screen.brokenLink).toHaveAttribute("href", "/practice/page-does-not-exist");
  // toHaveAttribute читает HTML-атрибут href и сверяет его с ожидаемым путем. Вкладка остается на месте.
}
// Закрываем проверку адреса ссылки.
