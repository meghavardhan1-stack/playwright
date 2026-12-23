class SecurePage {

    get secureArea() {
        return $('h2=Secure Area');
    }

    get flashAlert() {
        return $('#flash');
    }
}

module.exports = new SecurePage();