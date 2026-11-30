export class ResizablePage {
  // export делает класс доступным для импорта во флоу. Один экземпляр хранит локаторы одной вкладки.
  constructor(page) {
    // new вызывает constructor и передает page. Через этот объект Playwright будет работать с открытой вкладкой.
    this.page = page;
    // Справа находится вкладка из аргумента. Слева this.page сохраняет ссылку на нее для методов класса.
    this.heading = page.locator("xpath=//h1[text()='Изменение размера']");
    // Находим заголовок тренажера через XPath. locator сохраняет способ поиска. Playwright обратится к текущему DOM в момент действия или проверки.
    // text() читает текстовый узел. Условие в квадратных скобках уточняет, какой элемент подходит.
    this.box = page.locator("xpath=//div[@id='resize-box-free']");
    // Находим свободно растягиваемый блок. locator сохраняет способ поиска. Playwright обратится к текущему DOM в момент действия или проверки.
    // //div выбирает элементы этого тега, а [@id] с заданным значением ограничивает поиск до "resize-box-free".
  }
  // Здесь заканчивается конструктор. Ниже идут методы для работы с экраном.
  async open() {
    // Объявляем переход на тренажер.
    await this.page.goto("/practice/resizable");
    // goto открывает путь тренажера относительно baseURL из конфига. await дожидается перехода после входа.
  }
  // Здесь заканчивается функция open.
  async resizeBox() {
    // Определяем асинхронный метод страницы. Его вызовет флоу на шаге работы с тренажером.
    await this.box.evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
    // Мгновенно прокручиваем блок выше баннера, чтобы мышь не опередила плавный скролл.
    this.before = await this.box.boundingBox();
    // Запоминаем исходные координаты и размеры блока.
    if (!this.before) throw new Error("Блок не найден");
    // Останавливаем тест, если элемент не виден и размеры неизвестны.
    await this.page.mouse.move(this.before.x + this.before.width - 5, this.before.y + this.before.height - 5);
    // Наводим указатель на ручку изменения размера.
    await this.page.mouse.down();
    // Зажимаем левую кнопку мыши.
    await this.page.mouse.move(this.before.x + this.before.width + 75, this.before.y + this.before.height + 45, { steps: 8 });
    // Тянем угол вправо и вниз.
    await this.page.mouse.up();
    // Отпускаем ручку блока.
    this.after = await this.box.boundingBox();
    // Снимаем размеры после перетаскивания.
  }
  // Здесь заканчивается функция resizeBox.
}
// Здесь заканчивается класс страницы.
