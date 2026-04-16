
import { test as base, expect, devices, Page } from '@playwright/test';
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


test('@Regress recently played', async ({ page }) => {

async function gotoRandomGame(page: Page) {
  const games = [
    'https://sweepnext-stage.wiztechgroup-services.com/game/real/3792',
    'https://sweepnext-stage.wiztechgroup-services.com/game/real/3796',
    'https://sweepnext-stage.wiztechgroup-services.com/game/real/3794',
    'https://sweepnext-stage.wiztechgroup-services.com/game/real/3791',
  ];

  const randomGame = games[Math.floor(Math.random() * games.length)];
  await page.goto(randomGame);
}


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


await page.getByRole('button', { name: 'Recently played' }).click();

await delay5Seconds();
screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`Recently played`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();

await gotoRandomGame(page);

await delay5Seconds();
screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`Game page`, {
      body: screenshot,
      contentType: 'image/png', 
    });
await delay5Seconds();


await page.getByRole('button', { name: 'Play now' }).click();
await delay10Seconds(); 
await delay10Seconds();

await page.locator('iframe[title="Real game"]').contentFrame().locator('#spinBtn').click();
await delay5Seconds();
screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`Game is working`, {
      body: screenshot,
      contentType: 'image/png', 
    });
await delay5Seconds();

await page.goto('https://sweepnext-stage.wiztechgroup-services.com/');

await delay5Seconds(); 
await page.goto('https://sweepnext-stage.wiztechgroup-services.com/');


await page.getByRole('button', { name: 'Recently played' }).click();

await delay5Seconds();
screenshot = await page.screenshot({ fullPage: true });
    test.info().attach(`Recently played`, {
      body: screenshot,
      contentType: 'image/png', 
    });

await delay5Seconds();


});


