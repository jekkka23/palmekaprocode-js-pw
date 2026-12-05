export class BrokenResourcesPage {
  // class описывает, что хранит и умеет объект страницы. export открывает класс для импорта.
  constructor(page) {
  // constructor срабатывает при new. В page приходит вкладка текущего теста.
    this.page = page;
    // this - создаваемый объект. Сохраняем в нем page, чтобы вкладка была доступна в open().
    this.heading = page.locator("xpath=//h1[text()='Битые ссылки и изображения']");
    // locator хранит правило поиска. XPath //h1 ищет заголовки, [text()=...] сверяет их текст.
    this.validImage = page.locator("xpath=//img[@id='valid-image']");
    // В XPath //img выбирает теги img, а [@id=...] проверяет значение атрибута id.
    this.brokenImage = page.locator("xpath=//img[@id='broken-image']");
    // Тот же тег img, другой id. Тег остается в DOM даже при ошибке загрузки картинки.
    this.brokenLink = page.locator("xpath=//a[@id='broken-link']");
    // XPath //a выбирает ссылки. id "broken-link" отличает нужную ссылку от остальных.
  }
  // Закрываем constructor. В объекте уже сохранены вкладка и четыре локатора.
  async open() {
  // open() - метод объекта страницы. async означает, что метод возвращает Promise.
    await this.page.goto("/practice/broken-links");
    // goto открывает путь относительно baseURL. Promise представляет результат перехода.
    // await ждет этот результат и только после этого продолжает выполнение метода.
  }
  // Закрываем метод open(). Теперь его можно вызвать через объект страницы.
}
// Последняя скобка закрывает весь класс.
