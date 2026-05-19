# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: loginParam.spec.ts >> Valid Login Test
- Location: tests\loginParam.spec.ts:5:5

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - generic [ref=e5]:
    - generic [ref=e9]:
      - textbox "Username" [active] [ref=e11]: Administrator
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_user
        - text: locked_out_user
        - text: problem_user
        - text: performance_glitch_user
        - text: error_user
        - text: visual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'; 
  2  | import {test} from './paramData';
  3  | import {users} from './userjson.json';
  4  | 
  5  | test('Valid Login Test', async({page})=>{
  6  |     await page.goto('https://www.saucedemo.com/')
  7  |     await page.locator('[data-test="username"]').fill(process.env.USERNAME);
> 8  |     await page.locator('[data-test="password"]').fill(process.env.PASSWORD);
     |                                                  ^ Error: locator.fill: value: expected string, got undefined
  9  |     await page.locator('[data-test="login-button"]').click();
  10 |     await expect(page.locator('[data-test="title')).toContainText('prodcuts');
  11 | })
  12 | 
  13 | 
  14 | 
  15 | // const usernames = ['standard_user','visual_user']
  16 | // for (const username of usernames){
  17 | //     test(`Valid Login Test using const ${username}`, async({page})=>{
  18 | //         await page.goto('https://www.saucedemo.com/')
  19 | //         await page.locator('[data-test="username"]').fill(username);
  20 | //         await page.locator('[data-test="password"]').fill('secret_sauce');
  21 | //         await page.locator('[data-test="login-button"]').click();
  22 | //         await expect(page.locator('[data-test="title"]')).toContainText('Products');
  23 | //     })
  24 | // }
  25 | 
  26 | 
  27 | 
  28 | //  test('parameterize - valid creds', async({page, username})=>{
  29 | //         await page.goto('https://www.saucedemo.com/')
  30 | //         await page.locator('[data-test="username"]').fill(username);
  31 | //         await page.locator('[data-test="password"]').fill('secret_sauce');
  32 | //         await page.locator('[data-test="login-button"]').click();
  33 | //         await expect(page.locator('[data-test="title"]')).toContainText('Products');
  34 | //     })
  35 | 
  36 | // users.forEach((user, index)=>{
  37 | //     test(`valid json creds ${index +1} and  $(user.username)`, async({page}) => {
  38 | //             await page.goto('https://www.saucedemo.com/')
  39 | //             await page.locator('[data-test="username"]').fill(user.username);
  40 | //             await page.locator('[data-test="password"]').fill(user.password);
  41 | //             await page.locator('[data-test="login-button"]').click();
  42 | //             await expect(page.locator('[data-test="title"]')).toContainText('Products');
  43 | //         })
  44 | // })
```