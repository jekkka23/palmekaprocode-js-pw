export class PracticeFormPage {
  // Этот класс используют флоу из functions_practice_form.js.
  // Каждый флоу создает объект страницы для своей вкладки.
  constructor(page) {
    // Вызов new во флоу передает сюда вкладку page, которую Playwright создал для теста.
    this.page = page;
    // Сохраняем вкладку в объекте. На ней open() выполнит переход, а локаторы будут искать элементы.
    this.heading = page.locator("xpath=//h1[text()='Учебная форма']");
    // XPath выбирает h1 с точным текстом. Локатор хранит правило поиска.
    // Ассерт первого шага применит его после перехода в тренажер.
    this.firstName = page.locator("xpath=//input[@id='first-name']");
    // Поле имени получает data.firstName из флоу. В итоговом окне это имя войдет в строку "Ученик".
    this.lastName = page.locator("xpath=//input[@id='last-name']");
    // Поле фамилии получает data.lastName. Флоу передаст те же имя и фамилию ассерту результата.
    this.gender = page.locator("xpath=//input[@id='gender-female']");
    // Радиокнопка gender-female. submit() отметит ее перед отправкой формы.
    this.phone = page.locator("xpath=//input[@id='mobile-number']");
    // Поле mobile-number. submit() заполняет его строкой data.phone.
    this.birthDate = page.locator("xpath=//input[@id='birth-date']");
    // Поле birth-date. submit() передает сюда дату из data.birthDate в формате год-месяц-день.
    this.region = page.locator("xpath=//select[@id='region']");
    // Первый список задает регион. От него зависит, какие варианты появятся в списке городов.
    this.city = page.locator("xpath=//select[@id='city']");
    // Второй список получает город из data.city после выбора региона.
    this.submitButton = page.locator("xpath=//button[@id='submit-student-form']");
    // Кнопка отправляет значения, накопленные в форме, и открывает итоговое окно.
    this.summary = page.locator("xpath=//section[@aria-labelledby='student-summary-title']");
    // Находим раздел по aria-labelledby. Через него дальше ищем две нужные строки итогового окна.
    this.student = this.summary.locator("xpath=.//tr[th[text()='Ученик']]/td");
    // XPath с .// ищет внутри summary строку с заголовком "Ученик" и берет ее ячейку td.
    this.location = this.summary.locator("xpath=.//tr[th[text()='Регион и город']]/td");
    // Из того же summary берем ячейку строки "Регион и город". assertSubmission() прочитает ее отдельно.
  }
  // Объект страницы готов. Ниже находятся методы, которые вызывает флоу.
  async open() {
    // Флоу вызывает open() после login(page), чтобы продолжить в той же авторизованной вкладке.
    await this.page.goto("/practice/practice-form");
    // goto открывает указанный путь относительно baseURL из playwright.config.js.
    // После перехода первый шаг флоу сверит заголовок.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
  async submit(data) {
    // В functions_practice_form.js этот метод заполняет форму объектом data и отправляет его.
    await this.firstName.fill(data.firstName);
    // Вводим имя из data.firstName. Позже ассерт соберет из него и фамилии ожидаемый текст.
    await this.lastName.fill(data.lastName);
    // Вводим фамилию из data.lastName, сохраняя эту же пару для сверки результата.
    await this.gender.check();
    // Отмечаем radio gender-female. На это поле во флоу отдельное значение не передается.
    await this.phone.fill(data.phone);
    // Строка data.phone идет в поле номера. Это сохраняет формат, заданный во флоу.
    await this.birthDate.fill(data.birthDate);
    // Передаем строку data.birthDate в поле даты, например "2000-01-15".
    await this.region.selectOption({ label: data.region });
    // Выбираем регион по видимой подписи label. После выбора форма обновит варианты города.
    await this.city.selectOption({ label: data.city });
    // Выбираем город по label из того же data. Список уже зависит от региона, выбранного строкой выше.
    await this.submitButton.click();
    // Отправляем форму. На следующем шаге assertSubmission() дождется итогового окна.
  }
  // Возвращаем управление строке с вызовом в файле флоу.
}
// Закрываем класс. Флоу получает доступ к локаторам и методам через объект страницы.
