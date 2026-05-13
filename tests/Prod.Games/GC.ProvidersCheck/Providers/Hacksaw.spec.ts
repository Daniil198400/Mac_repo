import { test, Page, expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/LoginPage';
import { HomePage } from '../../../../pages/HomePage';
import { GamePage } from '../../../../pages/ClickOnPlayPage';
import { delay10Seconds, delay5Seconds } from '../../../../utils/utils';

// array of IDs
const gameIds = [
        "15065",
        "40511",
        "45869",
        "40503",
        "54488",
        "54487",
        "54486",
        "44289",
        "46239",
        "35901",
        "35923",
        "35924",
        "35925",
        "35926",
        "44287",
        "44288",
        "45864",
        "45862",
        "45861",
        "41106",
        "40974",
        "45891",
        "45890",
        "45889",
        "45888",
        "45887",
        "46163",
        "46159",
        "35228",
        "34485",
        "34474",
        "15059",
        "27052",
        "25130",
        "29160",
        "34117",
        "29159",
        "26309",
        "32719",
        "7280",
        "15081",
        "40975",
        "15044",
        "15056",
        "15053",
        "15029",
        "15026",
        "7425",
        "7328",
        "7302",
        "7310",
        "7314",
        "7378",
        "15077",
        "45892",
        "45886",
        "45885",
        "45882",
        "45881",
        "45880",
        "45878",
        "40976",
        "40977",
        "45877",
        "45313",
        "44780",
        "44779",
        "40533",
        "40519",
        "45874"
    ];


// function
async function playGames(page: Page) {
    for (const id of gameIds) {
        const gameUrl = `https://luckystake.com/game/real/${id}`;
        await page.goto(gameUrl);
        await delay5Seconds();

        // screenshot before Play now button
        let screenshot = await page.screenshot({ fullPage: true });
        test.info().attach(`game_${id}_before_playnow`, { 
            body: screenshot, 
            contentType: 'image/png' 
        });

        // click on Play now
        await page.getByRole('button', { name: 'Play now' }).click();
        await delay5Seconds();

        // waiting
        try {
      await page.waitForLoadState('networkidle', { timeout: 50000 });
    } catch {
      console.warn(' Network idle is not found after 50 сек, continue...');
    }
        await delay5Seconds();

        
        await delay10Seconds();



        // второй скриншот
        screenshot = await page.screenshot({ fullPage: true });
        test.info().attach(`game_${id}_after_wait`, { 
            body: screenshot, 
            contentType: 'image/png' 
        });


        await delay5Seconds();
    }
}

test('Hacksaw', async ({ page }) => {

    // autorization
  await page.goto('https://luckystake.com/');
  
  await page.getByTestId('login-header').click();
  await page.getByTestId('email-input-login').click();
  await page.getByTestId('email-input-login').fill('wiztest+80001@gmail.com');
  await page.getByTestId('password-input-login').click();
  await page.getByTestId('password-input-login').fill('Qwerty1!');
  await page.getByTestId('submit-button-login').click();

await delay5Seconds();
  await page.goto('https://luckystake.com/');

       const scImage = page.getByRole('img', { name: 'SC', exact: true });
        if (await scImage.isVisible()) {
          await scImage.scrollIntoViewIfNeeded();
          await scImage.click({ force: true });
          console.log('Клик по SC');
        }
      
        await delay5Seconds();
    // launching the games
    await playGames(page);
}); 
