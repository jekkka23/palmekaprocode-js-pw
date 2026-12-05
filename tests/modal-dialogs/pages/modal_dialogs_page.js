export class ModalDialogsPage {
  // Этот класс используют флоу из functions_modal_dialogs.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Модальные окна']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.openSmallButton = page.locator("xpath=//button[@id='small-modal']");
    // Кнопка small-modal открывает нужное окно. Ее использует showSmall().
    this.smallDialog = page.locator("xpath=//section[@aria-labelledby='small-modal-dialog-title']");
    // Раздел окна находим по его заголовку через aria-labelledby. Оба ассерта проверяют этот раздел.
    this.closeButton = this.smallDialog.locator("xpath=.//button[text()='Закрыть']");
    // .// ограничивает поиск кнопкой "Закрыть" внутри smallDialog. closeSmall() нажмет именно ее.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/modal-dialogs");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async showSmall() {
    // В functions_modal_dialogs.js этот метод нажимает кнопку открытия и передает окно проверке видимости.
    await this.openSmallButton.click();
    // Кликаем small-modal. В том же шаге assertSmallDialog() дождется окна и прочитает его текст.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async closeSmall() {
    // В functions_modal_dialogs.js этот метод нажимает "Закрыть" внутри окна.
    await this.closeButton.click();
    // Кликаем кнопку из smallDialog. После клика assertDialogClosed() дождется, пока окно станет скрытым.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
