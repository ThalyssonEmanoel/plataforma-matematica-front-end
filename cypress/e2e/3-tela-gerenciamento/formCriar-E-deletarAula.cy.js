let idAulaCriada

describe('Testando a atualização de um módulo.', () => {

    it('Acessando o módulo e o atualizando. caminho feliz.', () => {
        cy.visit('http://localhost:3000/modulos/gerenciar')

        cy.intercept('POST', 'http://localhost:3051/aula/').as('postRequest');

        cy.getByData("filtrarAno").should('exist')
        cy.getByData("filtrarAno").click()
        cy.get('[data-test="1º Ano"]').should('exist')
        cy.get('[data-test="1º Ano"]').click()

        cy.getByData("filtrarModulo").should('exist')
        cy.getByData("filtrarModulo").click()
        cy.get('[data-test="Introdução à Aritmética"]').should('exist')
        cy.get('[data-test="Introdução à Aritmética"]').click()

        cy.getByData("buttonCriarAula").click()

        // valida de o modal foi carregado
        cy.getByData("inputTitulo").should("exist")
        cy.getByData("inputDescricao").should("exist")
        cy.getByData("inputUrl").should("exist")
        cy.getByData("CriarAula").should("exist")

        // atualiza um módulo
        cy.getByData("inputTitulo").clear().type("Nova aula")
        cy.getByData("inputDescricao").clear().type("descrição da nova aula")
        cy.getByData("inputUrl").clear().type("https://www.youtube.com/watch?v=ralJmHG-DII")

        cy.getByData("CriarAula").click()
        cy.getByData("fecharModal").click()


        //valida se a requisição foi bem sucedida
        cy.wait('@postRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(201)
            expect(interception.response.body).to.have.property('error', false);

            idAulaCriada = interception.response.body.data.id
            
            cy.getByData(`titulo-aula-${idAulaCriada}`).should('exist').and('have.text', 'Nova aula')
        });

    })

    it('Exclusão da aula criada.', () => {

        cy.visit('http://localhost:3000/modulos/gerenciar')

        cy.wrap(null).then(() => {
          expect(idAulaCriada).to.exist;
    
          // Intercepta a requisição de exclusão
          cy.intercept('DELETE', `http://localhost:3051/aula/${idAulaCriada}`).as('deleteRequest');

          cy.getByData("filtrarAno").should('exist')
          cy.getByData("filtrarAno").click()
          cy.get('[data-test="1º Ano"]').should('exist')
          cy.get('[data-test="1º Ano"]').click()
  
          cy.getByData("filtrarModulo").should('exist')
          cy.getByData("filtrarModulo").click()
          cy.get('[data-test="Introdução à Aritmética"]').should('exist')
          cy.get('[data-test="Introdução à Aritmética"]').click()
    
          cy.getByData(`deletar-aula-${idAulaCriada}`).click();

          // Verifica se o modal de confirmação foi aberto
          cy.getByData(`modalConfirmacao`).should('be.visible')
          cy.getByData(`tituloConfirmacao`).should('be.visible').and('have.text', 'Confirmar Exclusão')
          cy.getByData(`buttonApagar`).click();

          cy.wait('@deleteRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);
    
            // Valida se a aula foi removida da tela
            cy.getByData(`titulo-aula-${idAulaCriada}`).should('not.exist');
          });
        });
      });

})
