export class DatePickerPage {
  // Этот класс используют флоу из functions_date_picker.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Выбор даты']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.date = page.locator("xpath=//input[@id='date-only']");
    // Поле для даты без времени заполняется из values.date. Ассерт сравнит с ним значение поля.
    this.dateTime = page.locator("xpath=//input[@id='date-time']");
    // Поле для даты и времени получает values.dateTime. Ассерт проверит его и текст результата.
    this.result = page.locator("xpath=//div[@id='date-result']");
    // Блок результата выводит выбранные значения. assertSelectedDates() читает из него дату со временем.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/date-picker");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async enterDates(values) {
    // В functions_date_picker.js этот метод заполняет два поля значениями из одного объекта values.
    await this.date.fill(values.date);
    // values.date идет в поле даты в формате год-месяц-день.
    await this.dateTime.fill(values.dateTime);
    // values.dateTime содержит и дату, и время. Буква T разделяет их. Ту же строку проверим в поле и выводе.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
