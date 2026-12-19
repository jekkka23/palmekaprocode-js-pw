export class DraggablePage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Перетаскивание']");
    // Локатор заголовка тренажера.
    this.box = page.locator("xpath=//div[@id='drag-box']");
    // Тяните меня.
    this.area = page.locator("xpath=//div[@id='drag-area']");
    // Рабочая область.
    this.position = page.locator("xpath=//div[@id='drag-position']/p");
    // Координаты.
  }

  async open() {
    await this.page.goto("/practice/draggable");
    // Открываем тренажер.
  }

  async moveBox(x, y) {
    await this.box.scrollIntoViewIfNeeded();
    // Прокручиваем страницу до элемента.
    const box = await this.box.boundingBox();
    // Получаем координаты и размеры элемента.
    const area = await this.area.boundingBox();
    // Получаем координаты и размеры элемента.
    if (!box || !area) throw new Error("Блок не найден");
    await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    // Перемещаем курсор по указанным координатам.
    await this.page.mouse.down();
    // Удерживаем левую кнопку мыши.
    await this.page.mouse.move(area.x + x + box.width / 2, area.y + y + box.height / 2, { steps: 8 });
    // Задаем целевые координаты относительно рабочей области.
    await this.page.mouse.up();
    // Отпускаем кнопку мыши.
  }

  async moveToTopLeft() {
    await this.box.scrollIntoViewIfNeeded();
    // Прокручиваем страницу до элемента.
    const box = await this.box.boundingBox();
    // Получаем координаты и размеры элемента.
    const area = await this.area.boundingBox();
    // Получаем координаты и размеры элемента.
    if (!box || !area) throw new Error("Блок не найден");
    await this.page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    // Перемещаем курсор по указанным координатам.
    await this.page.mouse.down();
    // Удерживаем левую кнопку мыши.
    await this.page.mouse.move(Math.max(0, area.x - 10), Math.max(0, area.y - 10), { steps: 8 });
    // Перемещаем курсор по указанным координатам.
    await this.page.mouse.up();
    // Отпускаем кнопку мыши.
  }
}
