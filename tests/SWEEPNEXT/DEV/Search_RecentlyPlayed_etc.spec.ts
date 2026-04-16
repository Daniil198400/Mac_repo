
import { test as base, expect, devices } from '@playwright/test';
import { delay10Seconds, delay5Seconds } from '../../../utils/utils';



const test = base.extend<{}>({
  context: async ({ browser }, use) => {
    const context = await browser.newContext({
      httpCredentials: {
        username: 'sweepnext',
        password: 'sweepnext!',
      },
      viewport: { width: 1650, height: 1080 }, // опционально, чтобы было больше видно
    });

    // Зум 75% для всех страниц в этом context
    // await context.addInitScript(() => {
    //   const applyZoom = () => {
    //     document.documentElement.style.zoom = '85%';
    //   };

    //   if (document.readyState === 'loading') {
    //     document.addEventListener('DOMContentLoaded', applyZoom);
    //   } else {
    //     applyZoom();
    //   }
    // });

    await use(context);
    await context.close();
  },
});


test('@Regress sections in lobby', async ({ page }) => {

await page.goto('https://sweepnext-stage.wiztechgroup-services.com');


await page.getByTestId('login-button').click();

await page.getByTestId('login-email-input').click();
await page.getByTestId('login-email-input').fill('dksld1@gmail.com');
await page.getByTestId('login-password-input').click();
await page.getByTestId('login-password-input').fill('Qwerty1!');
await page.getByTestId('login-submit-button-popup').click();

await delay5Seconds();
let screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`I am in lobby`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();
await delay10Seconds();

await page.getByRole('button', { name: 'Search' }).click();
await delay10Seconds();
await page.getByRole('textbox', { name: 'Search' }).fill('majestic');


await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`search`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

await page.getByRole('button', { name: 'Providers' }).nth(1).click();


await delay5Seconds();
screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`providers`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

await page.getByRole('button', { name: 'Categories' }).click();

await delay5Seconds();
screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`categories`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

    await page.getByTestId('close-button-searchgames').click();

await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`lobby`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

    await page.getByRole('button', { name: 'Recently played' }).click();

    await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`recently played`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

    await page.getByRole('button', { name: 'Favorites' }).click();

    await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`favorites`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

    await page.getByRole('button', { name: 'Trending' }).click();

    await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`trending`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

    await page.getByRole('button', { name: 'New' }).click();

    await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`new`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

    await page.getByRole('button', { name: 'Hold And Win' }).click();

    await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`hold and win`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

    await page.getByRole('button', { name: 'Animals' }).click();

    await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`animals`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

    await page.getByRole('button', { name: 'Classics' }).click();

    await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`classics`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();
    await page.getByRole('button', { name: 'Providers' }).click();

    await delay5Seconds();

screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`providers`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();



});


