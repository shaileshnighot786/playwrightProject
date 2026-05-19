import {test, expect} from '@playwright/test';

test.describe('DemoBlazeLogin Assignment', () =>{
    test.beforeEach( async ({page}) => {
        await page.goto('https://www.demoblaze.com/')
    })


test('DemoBlazeLogin', async({page}) =>{
    await page.click('#login2');
    const modal = page.locator('#logInModal');
    await expect(modal).toBeVisible();
    await page.locator('#loginusername').fill('ShaileshNighot');
    await page.locator('#loginpassword').fill('Test1234');
    await page.getByRole('button', {name: 'Log in'}).click();

})
test('DemoBlazeLogin and Welcome Test', async({page}) =>{
    const welcomeMessage = page.locator('#nameofuser');
    await expect(welcomeMessage).toHaveText('Welcome ShaileshNighot');
    await expect(welcomeMessage).toBeVisible();

})

test('Add to Cart Test', async ({page}) =>{
    await page.click('img[src="imgs/galaxy_s6.jpg"]');
    const addToCartBtn1 = page.getByRole('button', { name: /Add to cart/i});
    page.on('dialog', async dailog => {
        console.log(dailog.message());
        await dailog.accept();
    })
    await page.getByRole('link', {name: 'Home'}).click();
    await page.click('img[src="imgs/Lumia_1520.jpg"]');
    const addToCartBtn2 = page.getByRole('button', {name: /Add to cart/i});
    page.on('dialog', async dailog => {
        console.log(dailog.message());
        await dailog.accept();
    })
})
})