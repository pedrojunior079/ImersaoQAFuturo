describe('Buscar dispositivo', () => {
  it('Buscar um dispositivo', () => {
    cy.request({
      method: 'GET',
      url: 'https://api.restful-api.dev/objects'
    });
  });

  it('Buscar dispositivo por ID', () => {
    cy.request({
      method: 'GET',
      url: 'https://api.restful-api.dev/objects?id=3&id=5&id=5'
    });
    
  });
});