import {test, expect} from '@playwright/test';

const filePath1 = './screenshots/viewpage.png';
const filePath2 = './screenshots/fullpage.png';


// test('File Upload Test', async ({page}) =>{
//     await page.goto('https://the-internet.herokuapp.com/upload')
//     //method 1
//     // await page.setInputFiles('input#file-upload', filePath1)
//     // await page.getByRole('button', {name: 'Upload'}).click()
//     // await page.waitForTimeout(3000);
//     // await expect(page.getByText('viewpage.png')).toBeVisible()

//     //method2
//     const fileChoosePromise = page.waitForEvent('filechooser')
//     await page.locator('input#file-upload').click()
//     const filechooser = await fileChoosePromise
//     await filechooser.setFiles(filePath2)
//     await page.getByRole('button', {name: 'Upload'}).click();
//     await expect(page.getByText('fullpage.png')).toBeVisible();

// })

test('File Download Test', async ({page}) =>{
    await page.goto('https://the-internet.herokuapp.com/download')
    const [download] = await Promise.all([
        page.waitForEvent('download'),
        page.getByRole('link', {name: 'test_upload.txt'}).click()
    ])
    await download.saveAs('./downloadedFiles/test_upload.txt')
    console.log('File downloaded path...'+ await download.path())
})

