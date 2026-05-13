import { test, expect, chromium, Page } from '@playwright/test';
import { delay5Seconds } from '../../../utils/utils';

// ===== НАСТРОЙКИ =====
const TOTAL_USERS = 1000;
const PASSWORD = 'Qwerty1!';
const RUN_TAG = Date.now();

function generateEmail(index: number): string {
  return `wiztest+${RUN_TAG}-${index}@gmail.com`;
}

// ===== ОДНА РЕГИСТРАЦИЯ — ровно то, что у тебя в оригинале =====
async function registerOneUser(page: Page, index: number, email: string) {
  await page.goto('https://luckystake.dev/');
  await page.getByTestId('signup-header').click();

  await page.getByTestId('email-input-signup').fill(email);
  await page.getByTestId('password-input-signup').fill(PASSWORD);
  await page.getByTestId('age-consent-checkbox-signup').click();
  await page.getByTestId('submit-button-signup').click();

  await delay5Seconds();

  await page.goto('https://luckystake.dev/');

  await delay5Seconds();
  await delay5Seconds();

  // Скрин только каждого 10-го, чтобы репорт не распух
  if (index === 0 || (index + 1) % 10 === 0) {
    const shot = await page.screenshot({ fullPage: true });
    test.info().attach(`registered #${index + 1} (${email})`, {
      body: shot,
      contentType: 'image/png',
    });
  }
}

test('@Regress bulk UI registration 100 users', async () => {
  // 100 регистраций по UI это долго — закладываем 3 часа.
  test.setTimeout(3 * 60 * 60_000);

  const browser = await chromium.launch();
  const successEmails: string[] = [];
  const failures: Array<{ index: number; email: string; error: string }> = [];

  console.log(`🚀 Старт: ${TOTAL_USERS} регистраций, run tag ${RUN_TAG}`);
  const t0 = Date.now();

  for (let i = 0; i < TOTAL_USERS; i++) {
    const email = generateEmail(i);

    // КАЖДЫЙ юзер — в свежем контексте (как новое приватное окно)
    const context = await browser.newContext({
      httpCredentials: { username: 'luckystake', password: 'luckystake1!' },
    });
    const page = await context.newPage();

    try {
      await registerOneUser(page, i, email);
      successEmails.push(email);
      console.log(`✅ [${i + 1}/${TOTAL_USERS}] ${email}`);
    } catch (e: any) {
      const error = e?.message ?? String(e);
      failures.push({ index: i, email, error });
      console.log(`❌ [${i + 1}/${TOTAL_USERS}] ${email} — ${error}`);

      // Скрин с местом падения
      try {
        const shot = await page.screenshot({ fullPage: true });
        test.info().attach(`FAILED #${i + 1} (${email})`, {
          body: shot,
          contentType: 'image/png',
        });
      } catch {}
    } finally {
      await context.close().catch(() => {});
    }
  }

  await browser.close();

  const elapsedMin = ((Date.now() - t0) / 60_000).toFixed(1);
  console.log('===========================================');
  console.log(`Готово за ${elapsedMin} мин`);
  console.log(`Успех: ${successEmails.length}/${TOTAL_USERS}`);
  console.log(`Фейл:  ${failures.length}/${TOTAL_USERS}`);

  test.info().attach('success-emails.txt', {
    contentType: 'text/plain',
    body: Buffer.from(successEmails.join('\n')),
  });

  test.info().attach('failures.json', {
    contentType: 'application/json',
    body: Buffer.from(JSON.stringify(failures, null, 2)),
  });

  test.info().attach('summary.json', {
    contentType: 'application/json',
    body: Buffer.from(
      JSON.stringify(
        {
          runTag: RUN_TAG,
          total: TOTAL_USERS,
          success: successEmails.length,
          failed: failures.length,
          elapsedMinutes: Number(elapsedMin),
          password: PASSWORD,
        },
        null,
        2
      )
    ),
  });

  // Минимальный порог — хотя бы 80% прошли
  expect(successEmails.length).toBeGreaterThanOrEqual(Math.floor(TOTAL_USERS * 0.8));
});