


//naturalWidth фактическая ширина загруженного изображения; у неудачной загрузки равна нулю

//evaluate чтение DOM-свойства найденного элемента в браузере.

//toHaveAttribute проверка href битой ссылки без перехода на нее.

export class BrokenResourcesPage {
  // Все три флоу импортируют этот класс через export.
  // Каждый создает свой объект screen для вкладки, полученной из broken-links.spec.js.

  constructor(page) {
    // Строка new BrokenResourcesPage(page) во флоу вызывает этот constructor.
    // Параметр page - вкладка конкретного теста, которую ему выдал Playwright.
    this.page = page;
    // Сохраняем полученную вкладку в this.page. Ниже open() возьмет ее, чтобы открыть тренажер.

    this.heading = page.locator("xpath=//h1[text()='Битые ссылки и изображения']");
    // XPath ищет h1 по тексту. assertPageOpen() из assertions.js вызовет проверку на screen.heading.
    // locator хранит правило поиска, поэтому можно создать его до открытия тренажера.

    this.validImage = page.locator("xpath=//img[@id='valid-image']");
    // XPath //img ищет теги картинок, а [@id=...] оставляет тег с нужным id.
    // В assertions.js функция assertImageLoaded() использует этот локатор, чтобы прочитать ширину.

    this.brokenImage = page.locator("xpath=//img[@id='broken-image']");
    // Берем другой img по id "broken-image". Тег остается в DOM даже при неудачной загрузке.
    // В assertions.js функция assertImageBroken() прочитает complete и naturalWidth у этого тега.

    this.brokenLink = page.locator("xpath=//a[@id='broken-link']");
    // XPath //a находит ссылку по id "broken-link".
    // В assertions.js функция assertMissingPath() прочитает href именно у этой ссылки.
  }
  // К этому месту в объекте screen есть вкладка и четыре локатора для ассертов.


  async open() {
    // Флоу вызывает screen.open() на первом шаге после login(page).
    // async позволяет дождаться навигации внутри этого метода.
    await this.page.goto("/practice/broken-links");
    // goto берет путь тренажера и baseURL из playwright.config.js.
    // Когда переход закончится, флоу вызовет assertPageOpen(screen) на той же вкладке.
  }
  // Управление возвращается к строке с await screen.open() во флоу.
}
// Закрываем класс, из которого все три флоу создают screen.
