class SecurePage {

    get flashAlert() {
        return $('#flash');
    }

    get secureArea() {
        return $('h2=Secure Area');
    }
}

export default new SecurePage();