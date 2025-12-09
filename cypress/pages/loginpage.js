class Loginpage{

    elements = {
    usernameInput: () => cy.get('input[name="username"]'),
    passwordInput: () => cy.get('input[name="password"]'),
    loginButton: () => cy.get('button[type="submit"]'),
    
  }

        logintoApp(username,password){
            this.elements.usernameInput().type(username);
            this.elements.passwordInput().type(password);
            this.elements.loginButton().click();
        }

}

export default new Loginpage();