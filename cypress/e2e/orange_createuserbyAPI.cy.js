//In this suite, we try to create the user by API and validate the record in UI

import loginpage from "../pages/loginpage";

describe('Create Employee and User via API', () => {

  const id = String(Math.floor(100000 + Math.random() * 900000));
  const usern = `user_${Math.random().toString(36).substring(2, 8)}`;

  before(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/')

    loginpage.logintoApp('Admin','admin123');

  })

  it('should create an employee and assign a user login', () => {

    //Create employee
    cy.request({
      method: 'POST',
      url: '/web/index.php/api/v2/pim/employees',
      body: {
        firstName: 'Demo',
        middleName: '',
        lastName: 'User',
        employeeId: id
      }
    }).then(empRes => {

      const empNumber = empRes.body.data.empNumber

      // Create user
      cy.request({
        method: 'POST',
        url: '/web/index.php/api/v2/admin/users',
        body: {
          username: usern,
          password: 'Password@123',
          status: true,
          userRoleId: 2,   // ESS user
          empNumber: empNumber
        }
      }).then(userRes => {
        expect(userRes.status).to.eq(200)
      })

    })
      

    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers');

    //locating the created user from the user table ( using username)
    cy.get('.oxd-table').within(() =>{
      cy.contains(usern).should('be.visible');


    });

  })

})
