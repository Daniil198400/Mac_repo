import { test as base, expect, devices } from '@playwright/test';
import { LoginPage } from '../../../pages/LoginPage';
import { HomePage } from '../../../pages/HomePage';
import { delay10Seconds, delay5Seconds } from '../../../utils/utils';
import { PaymentForm } from '../../../pages/PaymentForm';
import { LoggedInPaymentForm } from '../../../pages/LoggedInPaymentForm';

const test = base.extend<{}>({
  context: async ({ browser }, use) => {
    const context = await browser.newContext({
      httpCredentials: {
        username: 'luckystake',
        password: 'luckystake1!',
      },
    });
    await use(context);
    await context.close();
  },
});

// ===== ХЕЛПЕР: эмулирует Ctrl+- / Ctrl++ через document.body.style.zoom =====
async function setBrowserZoom(
  page: import('@playwright/test').Page,
  factor: number,
) {
  await page.evaluate((f) => {
    document.body.style.zoom = String(f);
  }, factor);
  // дать странице время на reflow перед скриншотом
  await page.waitForTimeout(500);
}

// ===== ХЕЛПЕР: снять скрин на двух зумах с автосбросом =====
async function captureAtZooms(
  page: import('@playwright/test').Page,
  label: string,
  zooms: number[] = [1.25, 1.50, 0.80],
) {
  for (const z of zooms) {
    await setBrowserZoom(page, z);
    await delay5Seconds();
    const shot = await page.screenshot({ fullPage: true });
    test.info().attach(`${label} — zoom ${z}`, {
      body: shot,
      contentType: 'image/png',
    });
    await delay5Seconds();
  }
  // вернуть зум в норму, чтобы следующий шаг работал в обычном размере
  await setBrowserZoom(page, 1);
}

test('@Regress zooming', async ({ page }) => {
  // ===== ЛОГИН =====
  await page.goto('https://luckystake.dev/');

  await page.getByTestId('login-header').click();
  await page.getByTestId('email-input-login').click();
  await page.getByTestId('email-input-login').fill('dksld1@gmail.com');
  await page.getByTestId('password-input-login').click();
  await page.getByTestId('password-input-login').fill('Qwerty1!');
  await page.getByTestId('submit-button-login').click();
  await delay5Seconds();

  await page.reload();
  await delay5Seconds();

  // ===== HOME =====
  await captureAtZooms(page, 'home');

  // ===== VIP =====
  await page.reload();
  await delay5Seconds();
  await page.getByTestId('vip-button-header').click();
  await delay5Seconds();
  await captureAtZooms(page, 'vip');
});



