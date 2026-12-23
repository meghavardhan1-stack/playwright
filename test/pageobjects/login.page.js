
class LoginPage {

    get username() {
        return $('#username');
    }

    get password() {
        return $('#password');
    }

    get loginButton() {
        return $('button[type="submit"]');
    }

    async open() {
        await browser.url('/login');
    }
}

module.exports = new LoginPage();