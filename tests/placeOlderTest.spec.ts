import {test, expect} from '@playwright/test'
import LoginPage from '../pages/LoginPage'

test.describe('PlaceOrder Test...',()=>{
    test.beforeEach(async ({page}) => {
        await page.goto('/')
    })

    test('valid login test..', async({page}) =>{
        const loginPage = new LoginPage(page)
        await loginPage.loginIntoApp('standard_user','secret_sauce')
    })
})