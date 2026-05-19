import {test, expect} from '@playwright/test'; 

test('Auto Wait', async ({page}) =>{
   // test.setTimeout(45000)
    await page.goto('http://uitestingplayground.com/ajax')
    await page.locator('#ajaxButton').click()

    const txtElem = page. locator('.bg-success')
    const txtMsg = await txtElem.textContent()

    //console.log(txtMsg)
    //await expect(txtElem)toHaveText('Data loaded with AJAX get request.', {timeout: 20000})

    //expect(txtMsg).toContain('Data loaded with AJAX get request.')
    //expect(txtMsg).toBe('Data loaded with AJAX get request.')

  //  await expect(txtElem).toHaveText('Data loaded with AJAX get request.')
    await page.waitForTimeout(2000)
})

test('Waiting for Network response', async({page})=>{
    test.setTimeout(25000)
    await page.goto('http://uitestingplayground.com/')
    await page.getByRole('link',{name: 'Load Delay'}).click()
    page.waitForLoadState('domcontentloaded')
    await page.getByRole('button').click()
    
})