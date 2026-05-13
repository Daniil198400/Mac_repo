import { test, Page, expect } from '@playwright/test';
import { LoginPage } from '../../../../pages/LoginPage';
import { HomePage } from '../../../../pages/HomePage';
import { GamePage } from '../../../../pages/ClickOnPlayPage';
import { delay10Seconds, delay5Seconds } from '../../../../utils/utils';

// array of IDs
const gameIds = [
       "22897",
        "22863",
        "22860",
        "22856",
        "22895",
        "22894",
        "22891",
        "22890",
        "22889",
        "22886",
        "22885",
        "22882",
        "22899",
        "22878",
        "23024",
        "23023",
        "23026",
        "23021",
        "22880",
        "22879",
        "22876",
        "22875",
        "22874",
        "23016",
        "22898",
        "22873",
        "23032",
        "23020",
        "23014",
        "22858",
        "23008",
        "22995",
        "22986",
        "22872",
        "22938",
        "22935",
        "22933",
        "22928",
        "22925",
        "22923",
        "22921",
        "22920",
        "22917",
        "22915",
        "22914",
        "22947",
        "22943",
        "22941",
        "22940",
        "22945",
        "22871",
        "22913",
        "22912",
        "22985",
        "22984",
        "22911",
        "22981",
        "22870",
        "22978",
        "22910",
        "22973",
        "22909",
        "22908",
        "22972",
        "22906",
        "22905",
        "22866",
        "22852",
        "22861",
        "22862",
        "22865",
        "22854",
        "22887",
        "22855",
        "22857",
        "22850",
        "22853",
        "22848",
        "22851",
        "22849",
        "22846",
        "22841",
        "22844",
        "22904",
        "22840",
        "22839",
        "22842",
        "22836",
        "22837",
        "22835",
        "22830",
        "22902",
        "22868",
        "22971",
        "22833",
        "22966",
        "22829",
        "22827",
        "22965",
        "22826",
        "22822",
        "22821",
        "22820",
        "22818",
        "22819",
        "22824",
        "22816",
        "22814",
        "22813",
        "22809",
        "22812",
        "22804",
        "22803",
        "22800",
        "22799",
        "22796",
        "22797",
        "22795",
        "22798",
        "22791",
        "22792",
        "22788",
        "22790",
        "22786",
        "22785",
        "22960",
        "22782",
        "22779",
        "22778",
        "22777",
        "22954",
        "23035",
        "23033",
        "23029"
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

test('Evoplay', async ({ page }) => {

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
