export class FramesPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Фреймы']");
    // Локатор заголовка тренажера.
    this.largeFrame = page.locator("xpath=//iframe[@id='frame-one']");
    // Большой iframe.
    this.largeHeading = page.frameLocator("xpath=//iframe[@id='frame-one']").locator("xpath=//h1[@id='frame-heading']");
    // Заголовок внутри большого iframe.
    this.smallFrame = page.locator("xpath=//iframe[@id='frame-two']");
    // Маленький iframe.
    this.smallHeading = page.frameLocator("xpath=//iframe[@id='frame-two']").locator("xpath=//h2[@id='frame-text']");
    // Заголовок внутри маленького iframe.
  }

  async open() {
    await this.page.goto("/practice/frames");
    // Открываем тренажер.
  }
}
