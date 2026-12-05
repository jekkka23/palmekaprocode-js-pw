export class FilesPage {
  // Этот класс используют флоу из functions_upload_download.js и functions_download.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Загрузка и скачивание']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.upload = page.locator("xpath=//input[@id='upload-file']");
    // Поле выбора файла по id upload-file. uploadFile() передаст ему объект с именем, типом и содержимым.
    this.uploadedName = page.locator("xpath=//p[@id='uploaded-file-name']");
    // Подпись под полем загрузки. assertUploadedFile() прочитает ее после выбора файла.
    this.downloadLink = page.locator("xpath=//a[@id='download-file']");
    // Ссылка download-file. downloadFile() нажмет ее после подписки на событие download.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/upload-download");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async uploadFile(file) {
    // В functions_upload_download.js этот метод передает файл из флоу в поле выбора.
    await this.upload.setInputFiles(file);
    // setInputFiles получает объект file из functions_upload_download.js и назначает его полю upload-file.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async downloadFile() {
    // В functions_download.js этот метод возвращает объект Download для проверки имени.
    const pending = this.page.waitForEvent("download");
    // Подписываемся на download в текущей вкладке. pending хранит ожидание, которое должно быть готово до
    // клика.
    await this.downloadLink.click();
    // Нажимаем ссылку, которая запускает скачивание. Обработчик уже зарегистрирован строкой выше.
    return await pending;
    // Ждем объект Download из события и возвращаем его в functions_download.js. Ассерт прочитает
    // suggestedFilename().
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
