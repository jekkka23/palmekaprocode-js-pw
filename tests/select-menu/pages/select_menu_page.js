export class SelectMenuPage {
  // Этот класс используют флоу из functions_select_menu.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Селекты']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.value = page.locator("xpath=//select[@id='select-value']");
    // Первый select получает values.value. Ассерт проверяет выбранное значение option.
    this.role = page.locator("xpath=//select[@id='select-role']");
    // Список ролей получает values.role. Его проверяем отдельно от первого списка.
    this.colors = page.locator("xpath=//select[@id='select-colors']");
    // Список цветов принимает массив values.colors. Ассерт сверит полный набор выбранных значений.
    this.result = page.locator("xpath=//div[@id='select-result']");
    // Текстовый блок показывает итог выбора. Проверяем отдельно то, что увидит пользователь.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/select-menu");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async selectOptions(values) {
    // В functions_select_menu.js этот метод подставляет values в три селекта.
    await this.value.selectOption(values.value);
    // Передаем values.value строкой. selectOption находит option с таким значением value.
    await this.role.selectOption(values.role);
    // Передаем values.role во второй список. Проверка его значения будет отдельной строкой.
    await this.colors.selectOption(values.colors);
    // Для множественного списка передаем массив values.colors. Ассерт проверит оба выбранных варианта и
    // итоговый текст.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
