describe('Testando a atualização de um módulo.', () => {

    beforeEach('Realizando login com um usuário valido.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()


        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')

    }) 
    it("Deve listar as reservas cadastradas no sistema e verificar os dados retornados", () => {
  
        cy.get('section').should('exist');
    
        cy.get(':nth-child(1) > [data-test="modulo"]').should('exist');
        cy.get('td:nth-child(1)')
          .each(($el) => {
            // Verifica se cada célula não está vazia
            cy.wrap($el).should('not.be.empty');
          });
          cy.get(':nth-child(1) > [data-test="modulo"]').should('exist')
      cy.get('td:nth-child(2)')
        .each(($el) => {
          // Verifica se cada célula não está vazia
          cy.wrap($el).should('not.be.empty');
        });
          cy.get(':nth-child(1) > [data-test="data-inicio"]').should('exist')
          cy.get('td:nth-child(3)')
            .each(($el) => {
              // Verifica se cada célula não está vazia
              cy.wrap($el).should('not.be.empty');
            });
          cy.get(':nth-child(1) > [data-test="data-conclusao"]').should('exist')
        cy.get('td:nth-child(4)')
          .each(($el) => {
            // Verifica se cada célula não está vazia
            cy.wrap($el).should('not.be.empty');
          });
          cy.get(':nth-child(1) > [data-test="status"]').should('exist')
          cy.get('td:nth-child(5)')
            .each(($el) => {
              // Verifica se cada célula não está vazia
              cy.wrap($el).should('not.be.empty');
            });
            cy.get(':nth-child(1) > [data-test="actions"]').should('exist')
          cy.get('td:nth-child(6)')
            .each(($el) => {
              // Verifica se cada célula não está vazia
              cy.wrap($el).should('not.be.empty');
            });
  


        })
})