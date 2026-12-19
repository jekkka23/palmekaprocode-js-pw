export class SortablePage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Сортировка']");
    // Локатор заголовка тренажера.
    this.first = page.locator("xpath=//div[@id='sortable-list']/div[span[text()='Один']]");
    // Карточка Один.
    this.third = page.locator("xpath=//div[@id='sortable-list']/div[span[text()='Три']]");
    // Карточка Три.
    this.raiseSecond = page.locator("xpath=//button[@aria-label='Поднять Два']");
    // Поднять Два.
    this.lowerFirst = page.locator("xpath=//button[@aria-label='Опустить Один']");
    // Опустить Один.
    this.raiseFirst = page.locator("xpath=//button[@aria-label='Поднять Один']");
    // Поднять Один.
    this.lowerLast = page.locator("xpath=//button[@aria-label='Опустить Шесть']");
    // Опустить Шесть.
    this.result = page.locator("xpath=//div[@id='sort-result']/p");
    // Порядок карточек.
    this.cards = page.locator("xpath=//div[@id='sortable-list']/div/span");
    // Тексты всех карточек.
  }

  async open() {
    await this.page.goto("/practice/sortable");
    // Открываем тренажер.
  }

  async moveFirstToThird() {
    await this.first.dragTo(this.third);
    // Перетаскиваем элемент к указанной цели.
  }

  async raiseSecondCard() {
    await this.raiseSecond.click();
    // Нажимаем выбранный элемент.
  }

  async lowerFirstCard() {
    await this.lowerFirst.click();
    // Нажимаем выбранный элемент.
  }
}
