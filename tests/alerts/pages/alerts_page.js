export class AlertsPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Уведомления']");
    // Локатор заголовка тренажера.
    this.alertButton = page.locator("xpath=//button[@id='alert-button']");
    // Показать alert.
    this.timerButton = page.locator("xpath=//button[@id='timer-alert-button']");
    // Alert через 5 секунд.
    this.confirmButton = page.locator("xpath=//button[@id='confirm-button']");
    // Показать confirm.
    this.promptButton = page.locator("xpath=//button[@id='prompt-button']");
    // Показать prompt.
    this.result = page.locator("xpath=//div[@id='alert-result']/p");
    // Результат уведомления.
  }

  async open() {
    await this.page.goto("/practice/alerts");
    // Открываем тренажер.
  }

  async acceptAlert() {
    const dialogPromise = this.page.waitForEvent("dialog");
    // Начинаем ждать браузерный диалог до клика.
    const clickPromise = this.alertButton.click();
    // Запускаем клик: ожидаем его завершения после закрытия диалога.
    this.dialog = await dialogPromise;
    // Получаем объект Dialog.
    await this.dialog.accept();
    // Закрываем диалог выбранным действием.
    await clickPromise;
    // Дожидаемся завершения клика.
  }

  async acceptDelayedAlert() {
    const dialogPromise = this.page.waitForEvent("dialog");
    // Начинаем ждать браузерный диалог до клика.
    const clickPromise = this.timerButton.click();
    // Запускаем клик: ожидаем его завершения после закрытия диалога.
    this.dialog = await dialogPromise;
    // Получаем объект Dialog.
    await this.dialog.accept();
    // Закрываем диалог выбранным действием.
    await clickPromise;
    // Дожидаемся завершения клика.
  }

  async acceptConfirm() {
    const dialogPromise = this.page.waitForEvent("dialog");
    // Начинаем ждать браузерный диалог до клика.
    const clickPromise = this.confirmButton.click();
    // Запускаем клик: ожидаем его завершения после закрытия диалога.
    this.dialog = await dialogPromise;
    // Получаем объект Dialog.
    await this.dialog.accept();
    // Закрываем диалог выбранным действием.
    await clickPromise;
    // Дожидаемся завершения клика.
  }

  async dismissConfirm() {
    const dialogPromise = this.page.waitForEvent("dialog");
    // Начинаем ждать браузерный диалог до клика.
    const clickPromise = this.confirmButton.click();
    // Запускаем клик: ожидаем его завершения после закрытия диалога.
    this.dialog = await dialogPromise;
    // Получаем объект Dialog.
    await this.dialog.dismiss();
    // Закрываем диалог выбранным действием.
    await clickPromise;
    // Дожидаемся завершения клика.
  }

  async acceptPrompt() {
    const dialogPromise = this.page.waitForEvent("dialog");
    // Начинаем ждать браузерный диалог до клика.
    const clickPromise = this.promptButton.click();
    // Запускаем клик: ожидаем его завершения после закрытия диалога.
    this.dialog = await dialogPromise;
    // Получаем объект Dialog.
    await this.dialog.accept("Мария");
    // Закрываем диалог выбранным действием.
    await clickPromise;
    // Дожидаемся завершения клика.
  }

  async dismissPrompt() {
    const dialogPromise = this.page.waitForEvent("dialog");
    // Начинаем ждать браузерный диалог до клика.
    const clickPromise = this.promptButton.click();
    // Запускаем клик: ожидаем его завершения после закрытия диалога.
    this.dialog = await dialogPromise;
    // Получаем объект Dialog.
    await this.dialog.dismiss();
    // Закрываем диалог выбранным действием.
    await clickPromise;
    // Дожидаемся завершения клика.
  }
}
