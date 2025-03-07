describe('Testando a atualização de um módulo.', () => {

    beforeEach('Realizando login com um usuário valido.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()


        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')

    })

    it('Acessando o módulo e o atualizando. caminho feliz.', () => {
        cy.visit('http://localhost:3000/modulos/gerenciar')

        cy.intercept('PATCH', 'http://localhost:3051/modulo/1').as('patchRequest');

        cy.getByData("filtrarAno").should('exist')
        cy.getByData("filtrarAno").click()
        cy.get('[data-test="1º Ano"]').should('exist')
        cy.get('[data-test="1º Ano"]').click()

        cy.getByData("filtrarModulo").should('exist')
        cy.getByData("filtrarModulo").click()
        cy.get('[data-test="Introdução à Aritmética"]').should('exist')
        cy.get('[data-test="Introdução à Aritmética"]').click()

        // valida de o modal foi carregado
        cy.getByData("buttonAtzModulo").click()

        cy.getByData("inputTitulo").should("exist")
        cy.getByData("inputDescricao").should("exist")
        cy.getByData("inputImagem").should("exist")
        cy.getByData("inputAno").should("exist")
        cy.getByData("buttonAtualizarModulo").should("exist")

        // atualiza um módulo
        cy.getByData("inputTitulo").clear().type("Módulo atualizado")
        cy.getByData("inputDescricao").clear().type("descrição de um módulo atualizado")
        cy.getByData("inputAno").should("exist")
        cy.getByData("inputAno").click()
        cy.getByData("inputAno-1").click()

        cy.getByData("buttonAtualizarModulo").click()

        // valida se o título do módulo foi atualizado na tela
        cy.getByData("titulo-modulo").should('exist').and('have.text', 'Módulo de Módulo atualizado')

        //valida se a requisição foi bem sucedida
        cy.wait('@patchRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);
            console.log(interception.response.body)
      
            expect(interception.response.body).to.have.property('error', false);
        });

        //atualiza o módulo novamente com o titulo original
        cy.getByData("buttonAtzModulo").click()

        cy.getByData("inputTitulo").clear().type("Introdução à Aritmética")
        cy.getByData("inputDescricao").clear().type("descrição de um módulo atualizado")
        cy.get('[data-test="inputAno"]').click()
        cy.get('[data-test="inputAno-1"]').click()

        cy.getByData("buttonAtualizarModulo").click()
        
        //valida se a requisição foi bem sucedida
        cy.wait('@patchRequest').then((interception) => {
            expect(interception.response.statusCode).to.eq(200);
            console.log(interception.response.body)
      
            expect(interception.response.body).to.have.property('error', false);
          });
          
        // valida se o título do módulo foi atualizado na tela
        cy.getByData("titulo-modulo").should('exist').and('have.text', 'Módulo de Introdução à Aritmética')
    })
})


describe('Testando atualizar Módulo. (CAMINHO TRISTE)', () => {

    beforeEach('Realizando login com um usuário valido.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()


        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')

    })

    it('tentando atualizar um módulo sem passar os paramentros.', () => {
      cy.visit('http://localhost:3000/modulos/gerenciar')
  
      cy.intercept('PATCH', 'http://localhost:3051/aula/25').as('patchRequest');
  
      cy.getByData("filtrarAno").should('exist')
      cy.getByData("filtrarAno").click()
      cy.get('[data-test="1º Ano"]').should('exist')
      cy.get('[data-test="1º Ano"]').click()
  
      cy.getByData("filtrarModulo").should('exist')
      cy.getByData("filtrarModulo").click()
      cy.get('[data-test="Introdução à Aritmética"]').should('exist')
      cy.get('[data-test="Introdução à Aritmética"]').click()
  
      // valida de o modal foi carregado
      cy.getByData("buttonAtzModulo").click()
  
      cy.getByData("inputTitulo").should("exist")
      cy.getByData("inputDescricao").should("exist")
      cy.getByData("buttonAtualizarModulo").should("exist")
  
      // deixa os imputs vazios
      cy.getByData("inputTitulo").clear()
      cy.getByData("inputDescricao").clear()
  
      cy.getByData("buttonAtualizarModulo").click()
  
      // valida se as mensagens de erro aparecem na tela
      cy.getByData("errorTitulo").should('exist').and('have.text', 'Título é obrigatório.')
      cy.getByData("errorDescricao").should('exist').and('have.text', 'A Descrição é obrigatória.')
      cy.getByData("errorSerie").should('exist').and('have.text', 'Você precisa selecionar uma turma.')
    })
})