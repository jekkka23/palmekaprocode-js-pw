export class ModalDialogsPage {
  // export делает класс доступным для импорта во флоу. Один экземпляр хранит локаторы одной вкладки.
  constructor(page) {
    // new вызывает constructor и передает page. Через этот объект Playwright будет работать с открытой вкладкой.
    this.page = page;
    // Справа находится вкладка из аргумента. Слева this.page сохраняет ссылку на нее для методов класса.
    this.heading = page.locator("xpath=//h1[text()='Модальные окна']");
    // Находим заголовок тренажера. locator сохраняет способ поиска. Playwright обратится к текущему DOM в момент действия или проверки.
    // text() читает текстовый узел. Условие в квадратных скобках уточняет, какой элемент подходит.
    this.openSmallButton = page.locator("xpath=//button[@id='small-modal']");
    // Находим кнопку открытия маленького окна. locator сохраняет способ поиска. Playwright обратится к текущему DOM в момент действия или проверки.
    // //button выбирает элементы этого тега, а [@id] с заданным значением ограничивает поиск до "small-modal".
    this.smallDialog = page.locator("xpath=//section[@aria-labelledby='small-modal-dialog-title']");
    // Находим диалог внутри подложки маленького окна. locator сохраняет способ поиска. Playwright обратится к текущему DOM в момент действия или проверки.
    // //section выбирает элементы этого тега, а [@aria-labelledby] с заданным значением ограничивает поиск до "small-modal-dialog-title".
    this.closeButton = this.smallDialog.locator("xpath=.//button[text()='Закрыть']");
    // Находим кнопку с точным текстом внутри этого диалога.
  }
  // Здесь заканчивается конструктор. Ниже идут методы для работы с экраном.
  async open() {
    // Объявляем переход на тренажер.
    await this.page.goto("/practice/modal-dialogs");
    // goto открывает путь тренажера относительно baseURL из конфига. await дожидается перехода после входа.
  }
  // Здесь заканчивается функция open.
  async showSmall() {
    // Объявляем действие открытия окна.
    await this.openSmallButton.click();
    // Нажимаем кнопку маленького окна.
  }
  // Здесь заканчивается функция showSmall.
  async closeSmall() {
    // Объявляем действие закрытия окна.
    await this.closeButton.click();
    // Закрываем открытый диалог.
  }
  // Здесь заканчивается функция closeSmall.
}
// Здесь заканчивается класс страницы.
