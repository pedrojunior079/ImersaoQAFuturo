describe('Login', function() {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Login com sucesso", function() {
     cy.get('#user').type('pedro@exemplo.com');
     cy.get('#password').type('senha123');
     cy.get('#btnLogin').click();
  });
    
  it("Login com email vazio", function() {
      cy.get('#password').type('senha123');
      cy.get('#btnLogin').click();
  });

  it("Login com senha vazia", function() {
     cy.get('#user').type('pedro@exemplo.com');
     cy.get('#btnLogin').click();
  });


});
