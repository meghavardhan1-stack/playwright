const { Given, When, Then } = require('@wdio/cucumber-framework');

const LoginPage = require('../../test/pageobjects/login.page');
const SecurePage = require('../../test/pageobjects/secure.page');

Given('I am on the login page', async () => {
    await LoginPage.open();
});

When('I enter username {string}', async (username) => {
    await LoginPage.username.setValue(username);
});
When('I enter password {string}', async (password) => {
    await LoginPage.password.setValue(password);
});

When('I click the login button', async () => {
    await LoginPage.loginButton.click();
});

Then('I should see the secure area', async () => {
    await expect(SecurePage.secureArea).toBeDisplayed();
});