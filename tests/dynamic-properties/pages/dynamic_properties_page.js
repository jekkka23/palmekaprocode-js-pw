export class DynamicPropertiesPage {
  // Этот класс используют флоу из functions_dynamic_properties.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Динамические свойства']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.enabled = page.locator("xpath=//button[@id='enable-after']");
    // Кнопка enable-after. Она появляется в DOM сразу, а assertDelayedProperties() отдельно ждет, когда ее
    // можно нажать.
    this.visible = page.locator("xpath=//button[@id='visible-after']");
    // Кнопка visible-after. assertDelayedProperties() даст ей до 8 секунд на появление.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/dynamic-properties");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async waitForButton() {
    // В functions_dynamic_properties.js этот метод ждет появления кнопки enable-after и передает экран
    // следующему шагу.
    await this.enabled.waitFor({ state: "visible" });
    // waitFor проверяет видимость enable-after. Состояние enabled позже ждет отдельный ассерт.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
