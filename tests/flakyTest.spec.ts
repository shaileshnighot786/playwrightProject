import { test, expect } from '@playwright/test';

test.describe('Checkbox and radio button tests', ()=>{
    test.fail('Checkbox Test',{
        annotation: {
            type: 'issue',
            description: 'Producing flaky results, want to retry',
        }
    },async({page})=>{
        await page.getByRole('checkbox',{name: 'Sunday'}).check()
        const mondayCheckbox = page.getByRole('checkbox', {name: 'Monday'})
        await mondayCheckbox.check()
        await page.getByRole('checkbox',{name: 'Tuesday'}).check()
        await expect(mondayCheckbox).toBeChecked()
        await mondayCheckbox.uncheck()
        await expect(mondayCheckbox).not.toBeChecked()


    }
})
