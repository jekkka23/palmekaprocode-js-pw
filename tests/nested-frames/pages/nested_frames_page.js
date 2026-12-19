export class NestedFramesPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Вложенные фреймы']");
    // Локатор заголовка тренажера.
    this.parent = page.locator("xpath=//iframe[@id='parent-frame']");
    // Родительский iframe.
    this.parentFrame = page.frameLocator("xpath=//iframe[@id='parent-frame']");
    // Доступ к родительскому документу.
    this.parentText = this.parentFrame.locator("xpath=//p[@id='parent-frame-text']");
    // Текст родительского iframe.
    this.child = this.parentFrame.locator("xpath=//iframe[@id='child-frame']");
    // Вложенный iframe.
    this.childText = this.parentFrame.frameLocator("xpath=//iframe[@id='child-frame']").locator("xpath=//p[@id='child-frame-text']");
    // Текст вложенного iframe.
  }

  async open() {
    await this.page.goto("/practice/nested-frames");
    // Открываем тренажер.
  }
}
