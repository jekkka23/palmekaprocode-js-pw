export class MenuPage {
  constructor(page) {
    this.page = page;
    // Сохраняем исходную вкладку тренажера.
    this.heading = page.locator("xpath=//h1[text()='Меню']");
    // Локатор заголовка тренажера.
    this.home = page.locator("xpath=//a[@id='menu-home']");
    // Главная.
    this.about = page.locator("xpath=//a[@id='menu-about']");
    // О школе.
    this.products = page.locator("xpath=//button[@id='menu-products']");
    // Продукты.
    this.web = page.locator("xpath=//a[@id='menu-web']");
    // Веб-приложения.
    this.mobile = page.locator("xpath=//button[@id='menu-mobile']");
    // Мобильные приложения.
    this.android = page.locator("xpath=//a[@id='menu-android']");
    // Android.
    this.ios = page.locator("xpath=//a[@id='menu-ios']");
    // iOS.
  }

  async open() {
    await this.page.goto("/practice/menu");
    // Открываем тренажер.
  }

  async openHome() {
    await this.home.click();
    // Нажимаем выбранный элемент.
  }

  async openAbout() {
    await this.about.click();
    // Нажимаем выбранный элемент.
  }

  async openProductsMenu() {
    await this.products.hover();
    // Наводим курсор на элемент.
  }

  async openMobileMenu() {
    await this.products.hover();
    // Наводим курсор на элемент.
    await this.mobile.hover();
    // Наводим курсор на элемент.
  }

  async focusMobileMenu() {
    await this.products.focus();
    // Переводим фокус на элемент.
    await this.mobile.focus();
    // Переводим фокус на элемент.
  }

  async openWeb() {
    await this.web.click();
    // Нажимаем выбранный элемент.
  }

  async openAndroid() {
    await this.android.click();
    // Нажимаем выбранный элемент.
  }

  async openIos() {
    await this.ios.click();
    // Нажимаем выбранный элемент.
  }
}
