export class TabsPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Вкладки']");
    // Локатор заголовка тренажера.
    this.whatButton = page.locator("xpath=//button[@id='tab-what']");
    // Вкладка Что.
    this.whatPanel = page.locator("xpath=//div[@id='tab-panel-what']/p");
    // Текст вкладки Что.
    this.originButton = page.locator("xpath=//button[@id='tab-origin']");
    // Вкладка Откуда.
    this.originPanel = page.locator("xpath=//div[@id='tab-panel-origin']/p");
    // Текст вкладки Откуда.
    this.useButton = page.locator("xpath=//button[@id='tab-use']");
    // Вкладка Польза.
    this.usePanel = page.locator("xpath=//div[@id='tab-panel-use']/p");
    // Текст вкладки Польза.
  }

  async open() {
    await this.page.goto("/practice/tabs");
    // Открываем тренажер.
  }

  async openWhat() {
    await this.whatButton.click();
    // Нажимаем выбранный элемент.
  }

  async openOrigin() {
    await this.originButton.click();
    // Нажимаем выбранный элемент.
  }

  async openUse() {
    await this.useButton.click();
    // Нажимаем выбранный элемент.
  }
}
