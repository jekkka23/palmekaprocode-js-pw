export class BrowserWindowsPage {
  // Этот класс используют флоу из functions_browser_windows.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Окна браузера']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.newTab = page.locator("xpath=//button[@id='new-tab']");
    // Кнопка new-tab откроет дочернюю вкладку. openNewTab() сначала подготовит ожидание popup.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/browser-windows");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async openNewTab() {
    // В functions_browser_windows.js этот метод открывает popup и сохраняет локаторы внутри новой вкладки.
    const popupPromise = this.page.waitForEvent("popup");
    // До клика начинаем ждать popup у исходной вкладки page. popupPromise хранит будущее значение новой
    // вкладки.
    await this.newTab.click();
    // Нажимаем new-tab. Этот клик создает событие, на которое уже подписались.
    this.popup = await popupPromise;
    // Забираем новую вкладку из popupPromise и сохраняем ее в this.popup.
    this.popupText = this.popup.locator("xpath=//p[contains(text(), 'отдельная страница')]");
    // Ищем абзац с фразой "отдельная страница" уже в this.popup. assertPopupContent() проверит его видимость.
    this.popupHeading = this.popup.locator("xpath=//h1[text()='Новая вкладка']");
    // Ищем h1 "Новая вкладка" в том же popup. Флоу передаст оба локатора в assertions.js.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
