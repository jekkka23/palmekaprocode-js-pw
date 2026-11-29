export class WebTablesPage {
// Экспортируем страницу веб-таблицы.
  constructor(page) {
  // Получаем вкладку текущего теста.
    this.page = page;
    // Сохраняем вкладку для перехода и поиска строки.
    this.heading = page.locator("xpath=//h1[text()='Веб-таблица']");
    // Находим заголовок тренажера.
    this.addButton = page.locator("xpath=//button[@id='add-record']");
    // Находим кнопку открытия формы.
    this.firstName = page.locator("xpath=//input[@id='record-first-name']");
    // Находим поле имени.
    this.lastName = page.locator("xpath=//input[@id='record-last-name']");
    // Находим поле фамилии.
    this.email = page.locator("xpath=//input[@id='record-email']");
    // Находим поле почты.
    this.age = page.locator("xpath=//input[@id='record-age']");
    // Находим обязательный возраст.
    this.salary = page.locator("xpath=//input[@id='record-salary']");
    // Находим обязательную зарплату.
    this.department = page.locator("xpath=//input[@id='record-department']");
    // Находим поле отдела.
    this.saveButton = page.locator("xpath=//button[@id='save-record']");
    // Находим кнопку сохранения записи.
  }
  // Завершаем подготовку локаторов.
  async open() {
  // Объявляем переход к таблице.
    await this.page.goto("/practice/web-tables");
    // Открываем тренажер. Вход уже сделала функция login в спеке.
  }
  // Завершаем метод open.
  rowWithEmail(email) {
  // Получаем почту записи, которую надо проверить.
    return this.page.locator(`xpath=//tr[td[text()='${email}']]`);
    // Возвращаем строку с точной почтой в одной из ячеек.
  }
  // Завершаем метод поиска строки.
}
// Завершаем класс страницы.
