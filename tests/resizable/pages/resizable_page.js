export class ResizablePage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Изменение размера']");
    // Локатор заголовка тренажера.
    this.limited = page.locator("xpath=//div[@id='resize-box']");
    // Размер ограничен контейнером.
    this.boundary = page.locator("xpath=//div[div[@id='resize-box']]");
    // Контейнер ограниченного блока.
    this.free = page.locator("xpath=//div[@id='resize-box-free']");
    // Свободное изменение размера.
  }

  async open() {
    await this.page.goto("/practice/resizable");
    // Открываем тренажер.
  }

  async resizeLimited() {
    await this.limited.scrollIntoViewIfNeeded();
    // Прокручиваем страницу до элемента.
    this.before = await this.limited.boundingBox();
    // Получаем координаты и размеры элемента.
    this.limit = await this.boundary.boundingBox();
    // Получаем координаты и размеры элемента.
    if (!this.before || !this.limit) throw new Error("Блок не найден");
    await this.page.mouse.move(this.before.x + this.before.width - 5, this.before.y + this.before.height - 5);
    // Перемещаем курсор по указанным координатам.
    await this.page.mouse.down();
    // Удерживаем левую кнопку мыши.
    await this.page.mouse.move(this.before.x + this.before.width - 5, this.limit.y + this.limit.height + 70, { steps: 8 });
    // Перемещаем курсор по указанным координатам.
    await this.page.mouse.up();
    // Отпускаем кнопку мыши.
    this.after = await this.limited.boundingBox();
    // Получаем координаты и размеры элемента.
  }

  async resizeFree() {
    await this.free.evaluate((node) => node.scrollIntoView({ block: "start", behavior: "instant" }));
    // Прокручиваем страницу до элемента.
    this.before = await this.free.boundingBox();
    // Получаем координаты и размеры элемента.
    if (!this.before) throw new Error("Блок не найден");
    await this.page.mouse.move(this.before.x + this.before.width - 5, this.before.y + this.before.height - 5);
    // Перемещаем курсор по указанным координатам.
    await this.page.mouse.down();
    // Удерживаем левую кнопку мыши.
    await this.page.mouse.move(this.before.x + this.before.width + 75, this.before.y + this.before.height + 45, { steps: 8 });
    // Перемещаем курсор по указанным координатам.
    await this.page.mouse.up();
    // Отпускаем кнопку мыши.
    this.after = await this.free.boundingBox();
    // Получаем координаты и размеры элемента.
  }
}
