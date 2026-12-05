export class NestedFramesPage {
  // Этот класс используют флоу из functions_nested_frames.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Вложенные фреймы']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.parent = page.locator("xpath=//iframe[@id='parent-frame']");
    // Локатор внешнего iframe в основном DOM. assertChildFrameContent() сначала проверит его количество.
    this.childText = this.page.frameLocator("xpath=//iframe[@id='parent-frame']").frameLocator("xpath=//iframe[@id='child-frame']").locator("xpath=//p[@id='child-frame-text']");
    // Первый frameLocator входит в parent-frame, второй внутри него находит child-frame.
    // Последний locator ищет абзац уже в документе дочернего iframe.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/nested-frames");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
