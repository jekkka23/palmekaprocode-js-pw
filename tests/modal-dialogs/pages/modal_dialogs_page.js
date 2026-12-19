export class ModalDialogsPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Модальные окна']");
    // Локатор заголовка тренажера.
    this.smallButton = page.locator("xpath=//button[@id='small-modal']");
    // Маленькое окно.
    this.smallDialog = page.locator("xpath=//div[@id='small-modal-dialog']");
    // Подложка маленькое окно.
    this.smallHeading = this.smallDialog.locator("xpath=.//h2");
    // Заголовок окна.
    this.smallText = this.smallDialog.locator("xpath=.//p");
    // Текст окна.
    this.smallClose = this.smallDialog.locator("xpath=.//button[text()='Закрыть']");
    // Кнопка закрытия окна.
    this.largeButton = page.locator("xpath=//button[@id='large-modal']");
    // Большое окно.
    this.largeDialog = page.locator("xpath=//div[@id='large-modal-dialog']");
    // Подложка большое окно.
    this.largeHeading = this.largeDialog.locator("xpath=.//h2");
    // Заголовок окна.
    this.largeText = this.largeDialog.locator("xpath=.//p");
    // Текст окна.
    this.largeClose = this.largeDialog.locator("xpath=.//button[@aria-label='Закрыть']");
    // Кнопка закрытия окна.
  }

  async open() {
    await this.page.goto("/practice/modal-dialogs");
    // Открываем тренажер.
  }

  async openSmall() {
    await this.smallButton.click();
    // Нажимаем выбранный элемент.
  }

  async closeSmall() {
    await this.smallClose.click();
    // Нажимаем выбранный элемент.
  }

  async openLarge() {
    await this.largeButton.click();
    // Нажимаем выбранный элемент.
  }

  async closeLarge() {
    await this.largeClose.click();
    // Нажимаем выбранный элемент.
  }
}
