export class ProgressBarPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Прогресс-бар']");
    // Локатор заголовка тренажера.
    this.bar = page.locator("xpath=//div[@id='progress-bar']");
    // Прогресс-бар.
    this.percent = page.locator("xpath=//div[@id='progress-bar']/span");
    // Процент выполнения.
    this.start = page.locator("xpath=//button[@id='start-progress']");
    // Запустить или остановить.
    this.reset = page.locator("xpath=//button[@id='reset-progress']");
    // Сбросить.
  }

  async open() {
    await this.page.goto("/practice/progress-bar");
    // Открываем тренажер.
  }

  async startProgress() {
    await this.start.click();
    // Нажимаем выбранный элемент.
  }

  async stopProgress() {
    await this.start.click();
    // Нажимаем выбранный элемент.
  }

  async resetProgress() {
    await this.reset.click();
    // Нажимаем выбранный элемент.
  }
}
