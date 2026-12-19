export class SliderPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Слайдер']");
    // Локатор заголовка тренажера.
    this.range = page.locator("xpath=//input[@id='range-slider']");
    // Ползунок.
    this.value = page.locator("xpath=//output[@id='slider-value']");
    // Выведенное значение.
  }

  async open() {
    await this.page.goto("/practice/slider");
    // Открываем тренажер.
  }

  async setMinimum() {
    await this.range.press("Home");
    // Нажимаем клавишу на элементе.
  }

  async setMaximum() {
    await this.range.press("End");
    // Нажимаем клавишу на элементе.
  }

  async increase() {
    await this.range.press("ArrowRight");
    // Нажимаем клавишу на элементе.
  }

  async decrease() {
    await this.range.press("ArrowLeft");
    // Нажимаем клавишу на элементе.
  }
}
