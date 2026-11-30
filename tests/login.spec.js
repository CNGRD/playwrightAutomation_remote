const {test, expect} = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const HomePage = require('../pages/HomePage');

test('Verify Successful Login', async ({page}) => {
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);

    // Navigate to the login page and perform login
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');

    // Verify that the home page is displayed after successful login
    await expect(page.locator('.title')).toHaveText('Products');
    console.log('Login successful and home page is displayed.');
}); 
