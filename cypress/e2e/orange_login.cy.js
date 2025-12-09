import loginpage from "../pages/loginpage";

describe('OrangeHRM Login Test', () => {

  it('Should login successfully and show dashboard', () => {

    cy.visit('https://opensource-demo.orangehrmlive.com/')
    loginpage.logintoApp('Admin','admin123');
    

    //validation
    cy.url().should('include', '/dashboard')
    cy.contains('Dashboard').should('be.visible')

  })

})
