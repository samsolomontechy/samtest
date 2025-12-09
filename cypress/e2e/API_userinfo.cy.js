//In this suite, we try to get loggedIn user detail and validate. Negative case also handled

import token from '../fixtures/user.json';
const mytoken = token.usertoken;

describe('get userinfo', () => {

  it('should fetch user details for a valid access token', () => {
    cy.request({
      method: 'GET',
      url: 'https://dummyjson.com/users/me',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${mytoken}`
      },
    }).then((response) => {
      cy.log(JSON.stringify(response.body));

      //Validation
      expect(response.status).to.eq(200);
      expect(response.body).to.have.property('firstName','Emily')

    });
  });

  it('should fail with 401 when an invalid access token is provided', () => {
    cy.request({
      method: 'GET',
      url: 'https://dummyjson.com/users/me',
      failOnStatusCode: false,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer `
      },
    }).then((response) => {
      cy.log(JSON.stringify(response.body));

      //validation
      expect(response.status).to.eq(401);
      expect(response.body.message).to.eq('Invalid/Expired Token!');

    });
  });

});
