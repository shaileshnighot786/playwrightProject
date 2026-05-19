import {test, expect} from '@playwright/test';

test.describe('DemoBlazeLogin Assignment', () =>{
    test.beforeEach( async ({page}) => {
        await page.goto('https://www.demoblaze.com/')
    })


test('SampleScreenshot Test', async ({page}) =>{
    await page.screenshot({path: './screenshots/fullpage.png', fullPage: true});
    await page.screenshot({path: './screenshots/viewpage.png'})
    await page.locator('#colors').screenshot({path: './screenshot/element.png'})

    const shadowDom = await page.locator('span#shadow_content').textContent()
    console.log('Shado DOm text is ....' + shadowDom)
})
test.use({
    locale:'en-US',
    permissions:['geolocation'],
    geolocation: {longitude: -81.515755, latitude: 27.664827, accuracy: 100},   

})
test('Geolocation Test', async ({page}) =>{
    await page.goto('http://my-location.org/')
    await page.waitForTimeout(5000)
    await expect(page.locator('#address')).toContainText('FL 33825, United States')
})
})