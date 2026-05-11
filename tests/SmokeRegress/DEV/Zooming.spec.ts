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



test('@Regress zooming', async ({ page }) => {

await page.goto('https://luckystake.dev/');

await page.getByTestId('login-header').click();
await page.getByTestId('email-input-login').click();
await page.getByTestId('email-input-login').fill('dksld1@gmail.com');
await page.getByTestId('password-input-login').click();
await page.getByTestId('password-input-login').fill('Qwerty1!');
await page.getByTestId('submit-button-login').click();
await delay5Seconds();

await page.reload();


// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
let screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();


await page.reload()

await page.getByTestId('vip-button-header').click();


// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();






await page.reload()

await page.getByRole('link', { name: 'Rewards' }).click();

// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();








await page.goto('https://luckystake.dev');
await page.reload()


await page.getByText('Social Games').click();
await page.getByTestId('social-games-popular-button').click();
// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();









await page.reload()


await page.getByTestId('social-games-new-exclusive-button').click();

// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();



await page.reload()

await page.getByTestId('social-games-slots-button').click();


// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();






await page.reload()


await page.getByTestId('social-games-themes-button').click();

// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();





await page.reload()


await page.getByTestId('social-games-providers-button').click();
// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();






await page.reload();
  await page.goto('https://luckystake.dev/account/transactions#tabs=deposits');

// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();







await page.reload();
  await page.goto('https://luckystake.dev/promotions');

// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();


await page.reload();
  await page.goto('https://luckystake.dev/helpcenter');

// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();



await page.reload();
  await page.goto('https://luckystake.dev/player-safety');

// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();








await page.reload();
await page.goto('https://luckystake.dev/refer_friend');

// 0.75%
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.75';
});

await delay5Seconds();
 screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.75`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

// вернуть обратно
//await page.evaluate(() => {
// (document.documentElement.style as any).zoom = '';
//});
//await delay5Seconds();

// 0.50
await page.evaluate(() => {
  (document.documentElement.style as any).zoom = '0.50';
});

await delay5Seconds(); 

screenshot = await page.screenshot({ fullPage: true });
  test.info().attach(`zoom 0.50`, {
    body: screenshot,
    contentType: 'image/png',
  });
  await delay5Seconds();

});



