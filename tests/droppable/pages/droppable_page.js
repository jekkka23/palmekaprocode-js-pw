export class DroppablePage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Зона сброса']");
    // Локатор заголовка тренажера.
    this.source = page.locator("xpath=//div[@id='drag-source']");
    // Перетащите меня.
    this.zone = page.locator("xpath=//div[@id='drop-zone']");
    // Зона сброса.
    this.resetButton = page.locator("xpath=//button[@id='reset-drop']");
    // Сбросить.
  }

  async open() {
    await this.page.goto("/practice/droppable");
    // Открываем тренажер.
  }

  async dropSource() {
    await this.source.dragTo(this.zone);
    // Перетаскиваем элемент к указанной цели.
  }

  async resetDrop() {
    await this.resetButton.click();
    // Нажимаем выбранный элемент.
  }
}
