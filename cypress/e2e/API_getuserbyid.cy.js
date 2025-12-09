describe('template spec', () => {
  const id = 1;

  it('should fetch user details by user id', () => {
    cy.request({
      method: 'GET',
      url: `https://dummyjson.com/users/${id}`,
      headers: {
        'Content-Type': 'application/json',
      },
    }).then((response) => {
      cy.log(JSON.stringify(response.body));
      
      //Normal Validation
      expect(response.status).to.eq(200);
      expect(response.body.id).to.eq(id);
    });
  });
});

