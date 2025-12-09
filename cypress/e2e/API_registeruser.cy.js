//In this suite, we try to register a user . Negative case also handled.

describe('Add user API', () => {
  it('should create a user', () => {

    cy.request({
      method: 'POST',
      url: 'https://dummyjson.com/users/add',
      headers: {
        'Content-Type': 'application/json'
      },
      body: {
        firstName: 'Sam Solomon',
        lastName: 'Carmel',
        age: 25
    
      }
    }).then((response) => {
      cy.log(JSON.stringify(response.body));
      expect(response.status).to.eq(201);

      //object Validation
      expect(response.body.firstName).to.eq('Sam Solomon');
      expect(response.body.lastName).to.eq('Carmel');

      //schema validation
      expect(response.body).to.have.property('id').that.is.a('number');
      expect(response.body).to.have.property('firstName').that.is.a('string');
    });
  });

  it('should fail when body is empty / missing required field', () => {
    cy.request({
      method: 'POST',
      url: 'https://dummyjson.com/users/add',
      headers: {
        'Content-Type': 'application/json'
      },
      body: {
    
      }
    }).then((response) => {
      cy.log(JSON.stringify(response.body));
      
      //validating the status code
      expect(response.status).to.not.eq(201);

    });
  });
});
