import {expect} from '@playwright/test'; 
import {test} from './paramData';
import {users} from './userjson.json';

test('Valid Login Test', async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('[data-test="username"]').fill(process.env.USERNAME);
    await page.locator('[data-test="password"]').fill(process.env.PASSWORD);
    await page.locator('[data-test="login-button"]').click();
    await expect(page.locator('[data-test="title')).toContainText('prodcuts');
})



// const usernames = ['standard_user','visual_user']
// for (const username of usernames){
//     test(`Valid Login Test using const ${username}`, async({page})=>{
//         await page.goto('https://www.saucedemo.com/')
//         await page.locator('[data-test="username"]').fill(username);
//         await page.locator('[data-test="password"]').fill('secret_sauce');
//         await page.locator('[data-test="login-button"]').click();
//         await expect(page.locator('[data-test="title"]')).toContainText('Products');
//     })
// }



//  test('parameterize - valid creds', async({page, username})=>{
//         await page.goto('https://www.saucedemo.com/')
//         await page.locator('[data-test="username"]').fill(username);
//         await page.locator('[data-test="password"]').fill('secret_sauce');
//         await page.locator('[data-test="login-button"]').click();
//         await expect(page.locator('[data-test="title"]')).toContainText('Products');
//     })

// users.forEach((user, index)=>{
//     test(`valid json creds ${index +1} and  $(user.username)`, async({page}) => {
//             await page.goto('https://www.saucedemo.com/')
//             await page.locator('[data-test="username"]').fill(user.username);
//             await page.locator('[data-test="password"]').fill(user.password);
//             await page.locator('[data-test="login-button"]').click();
//             await expect(page.locator('[data-test="title"]')).toContainText('Products');
//         })
// })