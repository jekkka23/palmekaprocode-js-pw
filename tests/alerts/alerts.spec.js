import { test } from "@playwright/test";
// Подключаем test для объявления независимых тестов.
import { runAlertCase } from "./helpers/functions_alerts.js";
// Флоу проверки: Показать alert.
import { runDelayedAlertCase } from "./helpers/functions_delayed_alert.js";
// Флоу проверки: Alert через 5 секунд.
import { runConfirmAcceptCase } from "./helpers/functions_confirm_accept.js";
// Флоу проверки: Показать confirm и нажать OK.
import { runConfirmCancelCase } from "./helpers/functions_confirm_cancel.js";
// Флоу проверки: Показать confirm и нажать Отмена.
import { runPromptAcceptCase } from "./helpers/functions_prompt_accept.js";
// Флоу проверки: Показать prompt и ввести имя.
import { runPromptCancelCase } from "./helpers/functions_prompt_cancel.js";
// Флоу проверки: Показать prompt и нажать Отмена.

test.describe("Уведомления", () => {
  test("Показать alert", async ({ page }) => {
    await runAlertCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Alert через 5 секунд", async ({ page }) => {
    await runDelayedAlertCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Показать confirm и нажать OK", async ({ page }) => {
    await runConfirmAcceptCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Показать confirm и нажать Отмена", async ({ page }) => {
    await runConfirmCancelCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Показать prompt и ввести имя", async ({ page }) => {
    await runPromptAcceptCase(page, test);
    // Запускаем только флоу этого теста.
  });

  test("Показать prompt и нажать Отмена", async ({ page }) => {
    await runPromptCancelCase(page, test);
    // Запускаем только флоу этого теста.
  });
});
