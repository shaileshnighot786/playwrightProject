import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page}){
    await page.goto('https://testautomationpractice.blogspot.com/')
})

test('DoubleClickTest', async({page}) => {
    await page.getByRole('button', {name: 'Copy Text'}).dblclick()
    await expect(page.locator('#field2')).toHaveValue('Hello World')
    await page.waitForTimeout(2000)
})