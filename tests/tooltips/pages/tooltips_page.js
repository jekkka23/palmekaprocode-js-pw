export class TooltipsPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Подсказки']");
    // Локатор заголовка тренажера.
    this.button = page.locator("xpath=//button[@id='tooltip-button']");
    // Кнопка.
    this.input = page.locator("xpath=//input[@id='tooltip-input']");
    // Поле ввода.
    this.text = page.locator("xpath=//span[@id='tooltip-text']");
    // Текст с подсказкой.
    this.buttonWrapper = page.locator("xpath=//span[@data-tip='Подсказка у кнопки']");
    // Обертка подсказки кнопки.
    this.inputWrapper = page.locator("xpath=//span[@data-tip='Подсказка у поля']");
    // Обертка подсказки поля.
    this.textWrapper = page.locator("xpath=//span[@data-tip='Подсказка у текста']");
    // Обертка подсказки текста.
  }

  async open() {
    await this.page.goto("/practice/tooltips");
    // Открываем тренажер.
  }

  async hoverButton() {
    await this.button.hover();
    // Наводим курсор на элемент.
  }

  async focusInput() {
    await this.input.focus();
    // Переводим фокус на элемент.
  }

  async hoverText() {
    await this.text.hover();
    // Наводим курсор на элемент.
  }
}
