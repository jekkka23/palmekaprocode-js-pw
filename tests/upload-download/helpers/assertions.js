import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertPageOpen(screen) {
  // После open() флоу передает screen с локаторами из upload_download_page.js.
  await expect(screen.heading).toBeVisible();
  // Ждем видимый h1 через screen.heading из upload_download_page.js.
  // При таймауте флоу покажет ошибку открытия экрана в первом шаге.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertUploadedFile(screen, file) {
  // Вызывается из functions_upload_download.js.
  // Функция сверяет подпись под полем с file.name из того же объекта, который передали в uploadFile().
  await expect(screen.uploadedName).toContainText(file.name);
  // Локатор uploadedName читает текст, который тренажер показал после выбора файла. Сверяем его с file.name из
  // флоу.
}
// При ошибке флоу укажет "Шаг 3. Сверить имя".

export async function assertDownloadName(download, expectedName) {
  // Вызывается из functions_download.js.
  // Функция сравнивает имя из события download с expectedName, заданным во флоу.
  expect(download.suggestedFilename()).toBe(expectedName);
  // suggestedFilename() читает имя, которое сообщил браузер для скачивания. toBe сравнивает его со строкой
  // expectedName.
}
// При ошибке флоу укажет "Шаг 2. Скачать и проверить имя".
