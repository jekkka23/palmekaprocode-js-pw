export class AlertsPage {
  // Этот класс используют флоу из functions_alerts.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Уведомления']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.alertButton = page.locator("xpath=//button[@id='alert-button']");
    // Эта кнопка создает браузерный alert. Перед кликом acceptAlert() поставит обработчик dialog.
    this.result = page.locator("xpath=//div[@id='alert-result']/p");
    // Абзац внутри alert-result. Из него assertAlertResult() узнает, чем закончилось взаимодействие с alert.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/alerts");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async acceptAlert() {
    // В functions_alerts.js этот метод подключает одноразовый обработчик и принимает alert по клику.
    this.page.once("dialog", (dialog) => dialog.accept());
    // once связывает обработчик с ближайшим событием dialog. accept() нажимает подтверждение в браузерном
    // alert.
    await this.alertButton.click();
    // Нажимаем кнопку после регистрации обработчика. Затем assertAlertResult() проверит текст в DOM страницы.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
