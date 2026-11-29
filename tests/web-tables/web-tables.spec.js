import { test } from "@playwright/test";
// Подключаем test, чтобы объявить проверку.
import { login } from "../helpers/login.js";
// Подключаем общий вход под учебным аккаунтом.
import { runRecordCase } from "./helpers/functions_web_tables.js";
// Подключаем создание записи и проверку строки.

test("новая строка появляется в таблице", async ({ page }) => {
  // Playwright дает тесту отдельную вкладку page.
  await login(page);
  // Входим под учебным аккаунтом.
  await runRecordCase(page);
  // В этой же вкладке хелпер создаст запись и проверит ее в таблице.
});
