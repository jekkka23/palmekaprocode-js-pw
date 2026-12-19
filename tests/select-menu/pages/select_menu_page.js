export class SelectMenuPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Селекты']");
    // Локатор заголовка тренажера.
    this.value = page.locator("xpath=//select[@id='select-value']");
    // Выберите значение.
    this.role = page.locator("xpath=//select[@id='select-role']");
    // Роль.
    this.colors = page.locator("xpath=//select[@id='select-colors']");
    // Несколько цветов.
    this.valueResult = page.locator("xpath=//div[@id='select-result']/p[1]/b");
    // Выбранное значение.
    this.roleResult = page.locator("xpath=//div[@id='select-result']/p[2]/b");
    // Выбранная роль.
    this.colorsResult = page.locator("xpath=//div[@id='select-result']/p[3]/b");
    // Выбранные цвета.
  }

  async open() {
    await this.page.goto("/practice/select-menu");
    // Открываем тренажер.
  }

  async selectValue() {
    await this.value.selectOption("group-two");
    // Выбираем вариант списка.
  }

  async selectRole() {
    await this.role.selectOption({ label: "Наставник" });
    // Выбираем вариант списка.
  }

  async selectColors() {
    await this.colors.selectOption(["Красный", "Синий"]);
    // Выбираем вариант списка.
  }

  async removeRed() {
    await this.colors.selectOption(["Синий"]);
    // Выбираем вариант списка.
  }
}
