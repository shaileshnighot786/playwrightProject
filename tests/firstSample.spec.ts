import {test, expect} from "@playwright/test";

test('sample locator test',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')

    const pwLink = page.getByRole('link', {name: 'PlaywrightPractice'})
    await pwLink.click();
    await expect(page).toHaveTitle(/PlaywrightPractice/)
    const inpBox = page.getByRole('textbox',{name: 'Username:'})
    await inpBox.fill('TestUser')

    console.log(await inpBox.inputValue())
    expect(await inpBox.inputValue()).toBe('TestUser')

    await page.getByRole('button',{name: 'START'}).click()
    const newBtn = page.getByRole('button', {name:'STOP'})
    expect(await newBtn.textContent()).toBe('STOP')

    await page.getByLabel('Email Address:').fill('user@gmail.com')
    await page.getByPlaceholder('Enter your full name').fill('Test User')
    const toolTipText = await page.getByTitle('Tooltip text').textContent()
    console.log('Tooltip Text:', toolTipText)

})