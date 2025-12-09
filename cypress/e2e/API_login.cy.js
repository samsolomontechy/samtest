// In this suite, we will try to login and store access token
//Also, we have tested the invalid credential

describe('General Login', () => {
 
  it('should login successfully and return an access token', () => {
    cy.fixture('credential.json').then((mycredential) => {
      cy.request({
        method: 'POST',
        url: 'https://dummyjson.com/auth/login',
        headers: {
          'Content-Type': 'application/json'
        },
        body: {
          username: mycredential.validcred.username,
          password: mycredential.validcred.password,
          expiresInMins: 30
        }
      }).then((response) => {
        cy.log(response);

        // validation 
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property('accessToken');
 
        const token = response.body.accessToken;
        cy.log('Token: ' + token);
 
        cy.writeFile('cypress/fixtures/user.json', { usertoken: token });
      });
    });
  });

  it('should fail to login with invalid credentials', () => {
    cy.fixture('credential.json').then((mycredential) => {
      cy.request({
        method: 'POST',
        url: 'https://dummyjson.com/auth/login',
        failOnStatusCode: false,
        headers: {
          'Content-Type': 'application/json'
        },
        body: {
          username: mycredential.invalidcred.username,
          password: mycredential.invalidcred.password,
          expiresInMins: 30
        }
      }).then((response) => {

        //validation
        expect(response.status).to.eq(400);
        expect(response.body.message).to.eq('Invalid credentials');
      });
    });
  });
 
});