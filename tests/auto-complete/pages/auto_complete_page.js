export class AutoCompletePage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Автодополнение']");
    // Локатор заголовка тренажера.
    this.input = page.locator("xpath=//input[@id='auto-complete-input']");
    // Поле цвета.
    this.blueSuggestion = page.locator("xpath=//div[@id='color-suggestions']/button[text()='Синий']");
    // Подсказка Синий.
    this.redSuggestion = page.locator("xpath=//div[@id='color-suggestions']/button[text()='Красный']");
    // Подсказка Красный.
    this.blueTag = page.locator("xpath=//div[@id='color-tags']/span[button[@aria-label='Удалить Синий']]");
    // Тег Синий.
    this.redTag = page.locator("xpath=//div[@id='color-tags']/span[button[@aria-label='Удалить Красный']]");
    // Тег Красный.
    this.tags = page.locator("xpath=//div[@id='color-tags']/span");
    // Все выбранные теги.
    this.removeBlueButton = page.locator("xpath=//button[@aria-label='Удалить Синий']");
    // Удалить Синий.
    this.suggestions = page.locator("xpath=//div[@id='color-suggestions']");
    // Список подсказок.
  }

  async open() {
    await this.page.goto("/practice/auto-complete");
    // Открываем тренажер.
  }

  async chooseBlue() {
    await this.input.fill("Син");
    // Заполняем поле указанным значением.
    await this.blueSuggestion.click();
    // Нажимаем выбранный элемент.
  }

  async chooseRed() {
    await this.input.fill("Крас");
    // Заполняем поле указанным значением.
    await this.redSuggestion.click();
    // Нажимаем выбранный элемент.
  }

  async removeBlue() {
    await this.removeBlueButton.click();
    // Нажимаем выбранный элемент.
  }

  async enterUnknownColor() {
    await this.input.fill("Несуществующий цвет");
    // Заполняем поле указанным значением.
  }
}
