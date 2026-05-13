import { test, Page, expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/LoginPage';
import { HomePage } from '../../../../pages/HomePage';
import { GamePage } from '../../../../pages/ClickOnPlayPage';
import { delay10Seconds, delay5Seconds } from '../../../../utils/utils';

// array of IDs
const gameIds = [
        "29249",
        "45936",
        "45935",
        "40481",
        "40482",
        "54778",
        "40832",
        "46161",
        "46160",
        "46157",
        "46156",
        "46154",
        "46151",
        "44810",
        "44804",
        "44268",
        "44267",
        "44266",
        "44265",
        "29191",
        "29193",
        "29200",
        "29205",
        "29245",
        "29246",
        "29255",
        "29263",
        "29254",
        "29270",
        "29260",
        "29201",
        "29204",
        "29257",
        "29271",
        "29264",
        "40836",
        "40485",
        "40484",
        "40483",
        "29177",
        "29179",
        "29178",
        "29180",
        "29181",
        "29182",
        "29184",
        "29185",
        "29186",
        "29187",
        "29188",
        "29189",
        "29190",
        "29192",
        "29195",
        "29197",
        "29198",
        "29183",
        "29199",
        "29202",
        "29203",
        "29221",
        "29224",
        "29242",
        "29206",
        "29207",
        "29208",
        "29212",
        "29209",
        "29210",
        "29214",
        "29211",
        "29213",
        "29215",
        "29216",
        "29217",
        "29218",
        "29219",
        "29220",
        "29222",
        "29223",
        "29225",
        "29226",
        "29227",
        "29228",
        "29229",
        "29230",
        "29231",
        "29232",
        "29233",
        "29234",
        "29235",
        "29237",
        "29238",
        "29239",
        "29240",
        "29243",
        "54756",
        "29269",
        "29256",
        "29253",
        "29259",
        "29244",
        "29241",
        "29248",
        "29247",
        "29250",
        "29251",
        "29252",
        "29272",
        "29265",
        "29268",
        "54764",
        "29262",
        "54770",
        "29266",
        "29261",
        "29273",
        "29267"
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

test('ClickOnAdditionalStep (AVAILABLE ONLY IN CHROME) Penguin King', async ({ page }) => {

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
