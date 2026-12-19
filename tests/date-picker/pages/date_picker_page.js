export class DatePickerPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Выбор даты']");
    // Локатор заголовка тренажера.
    this.date = page.locator("xpath=//input[@id='date-only']");
    // Дата.
    this.dateTime = page.locator("xpath=//input[@id='date-time']");
    // Дата и время.
    this.dateResult = page.locator("xpath=//div[@id='date-result']/p[1]/b");
    // Выбранная дата.
    this.dateTimeResult = page.locator("xpath=//div[@id='date-result']/p[2]/b");
    // Выбранные дата и время.
  }

  async open() {
    await this.page.goto("/practice/date-picker");
    // Открываем тренажер.
  }

  async enterDate() {
    await this.date.fill("2026-10-01");
    // Заполняем поле указанным значением.
  }

  async enterDateTime() {
    await this.dateTime.fill("2026-10-01T12:30");
    // Заполняем поле указанным значением.
  }
}
