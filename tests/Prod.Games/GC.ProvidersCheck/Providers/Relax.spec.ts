import { test, Page, expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/LoginPage';
import { HomePage } from '../../../../pages/HomePage';
import { GamePage } from '../../../../pages/ClickOnPlayPage';
import { delay10Seconds, delay5Seconds } from '../../../../utils/utils';

// array of IDs
const gameIds = [
        "28559",
        "28605",
        "28617",
        "28620",
        "28606",
        "28600",
        "28555",
        "28577",
        "28612",
        "35543",
        "28615",
        "28560",
        "28584",
        "28542",
        "28567",
        "28611",
        "28593",
        "28561",
        "28591",
        "40489",
        "28551",
        "28550",
        "28589",
        "28562",
        "28619",
        "28576",
        "28580",
        "28601",
        "28574",
        "28587",
        "21067",
        "28547",
        "28569",
        "28563",
        "46165",
        "28571",
        "28621",
        "28604",
        "28573",
        "28578",
        "28537",
        "28613",
        "28568",
        "28549",
        "28603",
        "28535",
        "1",
        "28579",
        "38799",
        "45939",
        "28597",
        "28614",
        "28543",
        "28616",
        "28583",
        "28532",
        "28558",
        "28536",
        "28544",
        "28586",
        "28602",
        "3",
        "28607",
        "28533",
        "28564",
        "44806",
        "2",
        "28618",
        "28570",
        "28609",
        "28588",
        "28554",
        "28596",
        "54766",
        "28565",
        "28546",
        "28545",
        "54772",
        "28599",
        "40490",
        "28539",
        "28534",
        "28590"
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

test('Relax', async ({ page }) => {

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
