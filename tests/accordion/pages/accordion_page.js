export class AccordionPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Аккордеон']");
    // Локатор заголовка тренажера.
    this.qualityButton = page.locator("xpath=//button[@id='accordion-quality']");
    // Что такое качество?.
    this.qualityPanel = page.locator("xpath=//div[@id='accordion-panel-quality']/p");
    // Текст раздела.
    this.testingButton = page.locator("xpath=//button[@id='accordion-testing']");
    // Зачем нужно тестирование?.
    this.testingPanel = page.locator("xpath=//div[@id='accordion-panel-testing']/p");
    // Текст раздела.
    this.automationButton = page.locator("xpath=//button[@id='accordion-automation']");
    // Когда нужна автоматизация?.
    this.automationPanel = page.locator("xpath=//div[@id='accordion-panel-automation']/p");
    // Текст раздела.
  }

  async open() {
    await this.page.goto("/practice/accordion");
    // Открываем тренажер.
  }

  async toggleQuality() {
    await this.qualityButton.click();
    // Нажимаем выбранный элемент.
  }

  async toggleTesting() {
    await this.testingButton.click();
    // Нажимаем выбранный элемент.
  }

  async toggleAutomation() {
    await this.automationButton.click();
    // Нажимаем выбранный элемент.
  }
}
