// Validating the user table from user management

import loginpage from "../pages/loginpage";

describe('User Management Test', () => {

  it('Should login successfully and show dashboard', () => {

    cy.visit('https://opensource-demo.orangehrmlive.com/')
    loginpage.logintoApp('Admin','admin123');
    

    
    cy.contains('Admin').click();

    //validation for table visiblility
    cy.get('.oxd-table').should('be.visible');


    // validation for column header 
    cy.get('.oxd-table').within(() => {

  let tableheader = []
  let expectedheader = ["Username","User Role","Employee Name","Status","Actions"]

  cy.get('div[role="columnheader"]')
    .each((element) => {
      const header = element
        .text()
        .replace(/ascending|descending/gi, '')
        .trim()

      tableheader.push(header)
    })
    .then(() => {
      tableheader.shift()
      cy.log(JSON.stringify(tableheader))
      expect (tableheader).to.deep.equal(expectedheader);
    })

})
    //validate the firest row is not empty
    cy.get('div[role="row"]').eq(1).invoke('text').should('not.be.empty');

    

})

})
