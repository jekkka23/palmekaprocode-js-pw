import { expect } from "@playwright/test";
// Импортируем expect из Playwright. Ниже он сравнивает данные из вкладки с ожиданиями флоу.

export async function assertEmptySelection(selection) {
  // Вызывается из functions_selectable.js.
  // Функция подтверждает, что тренажер открыт и до кликов никакие элементы не выбраны.
  await expect(selection.heading).toBeVisible();
  // Ждем заголовок через selection.heading из selectable_page.js.
  await expect(selection.result).toHaveText("Ничего");
  // До выбора блок результата должен показывать "Ничего". Это исходное состояние следующих шагов.
}
// При ошибке флоу укажет "Шаг 1. Войти и открыть тренажер".

export async function assertTwoSelected(selection) {
  // Вызывается из functions_selectable.js.
  // Функция сверяет состояния двух кнопок и итог "1, 3".
  await expect(selection.first).toHaveAttribute("aria-pressed", "true");
  // aria-pressed элемента 1 должно быть true после первого клика.
  await expect(selection.third).toHaveAttribute("aria-pressed", "true");
  // У элемента 3 после второго клика тоже ожидаем aria-pressed со значением true.
  await expect(selection.result).toHaveText("1, 3");
  // В итоговой строке должны появиться номера обеих выбранных кнопок.
}
// При ошибке флоу укажет "Шаг 2. Выбрать два элемента".

export async function assertThirdSelected(selection) {
  // Вызывается из functions_selectable.js.
  // Функция после повторного клика подтверждает, что снят выбор первого и остался третий.
  await expect(selection.first).toHaveAttribute("aria-pressed", "false");
  // После removeFirst() у первой кнопки ожидаем aria-pressed со значением false.
  await expect(selection.third).toHaveAttribute("aria-pressed", "true");
  // Третью кнопку повторно не нажимали. Проверяем, что ее aria-pressed осталось true.
  await expect(selection.result).toHaveText("3");
  // В блоке итога теперь ожидаем только номер 3.
}
// При ошибке флоу укажет "Шаг 3. Снять первый элемент".
