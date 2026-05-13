import { test, Page, expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/LoginPage';
import { HomePage } from '../../../../pages/HomePage';
import { GamePage } from '../../../../pages/ClickOnPlayPage';
import { delay10Seconds, delay5Seconds } from '../../../../utils/utils';

// array of IDs
const gameIds = [
        "32900",
        "44801",
        "32899",
        "38801",
        "54757",
        "32913",
        "32892",
        "54392",
        "32906",
        "32898",
        "32897",
        "38809",
        "46158",
        "32896",
        "32895",
        "35542",
        "32914",
        "38802",
        "32923",
        "32918",
        "32907",
        "45938",
        "44811",
        "32891",
        "24098",
        "21849",
        "40842",
        "40827",
        "32894",
        "32893",
        "24084",
        "35203",
        "24086",
        "24087",
        "24088",
        "24089",
        "24090",
        "24092",
        "24094",
        "24099",
        "24165",
        "23231",
        "44270",
        "46162",
        "32904",
        "44807",
        "32934",
        "32933",
        "32932",
        "32931",
        "32930",
        "32929",
        "32928",
        "32927",
        "35541",
        "32922",
        "32921",
        "32920",
        "32919",
        "32909",
        "32915",
        "32910",
        "45937",
        "32903",
        "32902",
        "32912",
        "32905",
        "32901"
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

test('RedRake', async ({ page }) => {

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
