export class ResizablePage {
  // Этот класс используют флоу из functions_resizable.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Изменение размера']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.box = page.locator("xpath=//div[@id='resize-box-free']");
    // Локатор блока нужен для двух замеров boundingBox() и расчета координат правого нижнего угла.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/resizable");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async resizeBox() {
    // В functions_resizable.js этот метод сохраняет размеры до и после движения мыши.
    await this.box.evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
    // Прокручиваем блок в видимую область перед замером. Координаты дальше используем в движении мыши.
    this.before = await this.box.boundingBox();
    // boundingBox возвращает x, y, width и height. Сохраняем их как исходный замер before.
    if (!this.before) throw new Error("Блок не найден");
    // Если замер вернул null, шаг даст понятную ошибку до попытки читать координаты.
    await this.page.mouse.move(this.before.x + this.before.width - 5, this.before.y + this.before.height - 5);
    // Сдвигаем мышь к правому нижнему углу. Вычитаем по 5 пикселей, чтобы попасть внутрь ручки.
    await this.page.mouse.down();
    // Фиксируем начало перетягивания нажатием кнопки мыши.
    await this.page.mouse.move(this.before.x + this.before.width + 75, this.before.y + this.before.height + 45, { steps: 8 });
    // Ведем указатель правее и ниже начального блока. steps разбивает движение на восемь событий мыши.
    await this.page.mouse.up();
    // Отпускаем кнопку, чтобы закончить изменение размера.
    this.after = await this.box.boundingBox();
    // Сохраняем повторный замер after. assertSizeIncreased() сравнит ширину и высоту с before.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
