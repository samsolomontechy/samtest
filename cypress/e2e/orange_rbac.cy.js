// role based access validation for admin and non-admin role

import loginpage from "../pages/loginpage";

describe('Role based access testing', () => {

  it('Admin user should see Admin & PIM menu', () => {

    cy.fixture('orange.json').then((users) => {

      cy.visit('https://opensource-demo.orangehrmlive.com/')

      loginpage.logintoApp(users.admin.username,users.admin.password);

      const actualMenu = []

      cy.get('.oxd-main-menu-item-wrapper', {timeout : 10000})
        .each((element) => {
          actualMenu.push(element.text().trim())
        })
        .then(() => {
          expect(actualMenu).to.include('Admin')
          expect(actualMenu).to.include('PIM')
        })
    })
  })

  it('Non-admin user should NOT see Admin & PIM menu', () => {

    cy.fixture('orange.json').then((users) => {

      cy.visit('https://opensource-demo.orangehrmlive.com/')
      loginpage.logintoApp(users.nonadmin.username,users.nonadmin.password);

      const actualMenu = []

      cy.get('.oxd-main-menu-item-wrapper',{timeout : 10000})
        .each((element) => {
          actualMenu.push(element.text().trim())
        })
        .then(() => {
          expect(actualMenu).to.not.include('Admin')
          expect(actualMenu).to.not.include('PIM')
        })
    })
  })

})
