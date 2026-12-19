export class SelectablePage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Выбор элементов']");
    // Локатор заголовка тренажера.
    this.first = page.locator("xpath=//button[@id='selectable-1']");
    // Элемент 1.
    this.cards = page.locator("xpath=//div[@id='selectable-list']/button");
    // Все шесть карточек.
    this.selectedCards = page.locator("xpath=//div[@id='selectable-list']/button[@aria-pressed='true']");
    // Выбранные карточки.
    this.result = page.locator("xpath=//div[@id='selection-result']/p");
    // Результат выбора.
  }

  async open() {
    await this.page.goto("/practice/selectable");
    // Открываем тренажер.
  }

  async toggleFirst() {
    await this.first.click();
    // Нажимаем выбранный элемент.
  }

  async toggleAll() {
    for (const card of await this.cards.all()) {
      await card.click();
      // Нажимаем выбранный элемент.
    }
  }
}
