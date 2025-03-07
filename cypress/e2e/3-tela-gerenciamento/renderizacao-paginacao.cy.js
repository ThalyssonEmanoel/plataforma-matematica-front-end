describe('Testando a renderização da tela de Conteúdo.', () => {

    beforeEach('Realizando login com um usuário valido.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()


        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')

    })

    it('Valida o carregamento das aulas, títulos e botões', () => {
        cy.visit('http://localhost:3000/modulos/gerenciar')

        cy.getByData("filtrarAno").should('exist')
        cy.getByData("filtrarAno").click()
        cy.get('[data-test="1º Ano"]').should('exist')
        cy.get('[data-test="1º Ano"]').click()

        cy.getByData("filtrarModulo").should('exist')
        cy.getByData("filtrarModulo").click()
        cy.get('[data-test="Frações e Decimais"]').should('exist')
        cy.get('[data-test="Frações e Decimais"]').click()

        cy.getByData("titulo-modulo").should('be.visible')

        cy.getByData("buttonAtzModulo").should('be.visible')

        cy.getByData("buttonCriarAula").should('be.visible')

        cy.getByData("titulo-aula-1").should('be.visible')
        cy.getByData("atualizar-aula-1").should('be.visible')
        cy.getByData("deletar-aula-1").should('be.visible')

        cy.getByData("titulo-aula-2").should('be.visible')
        cy.getByData("atualizar-aula-2").should('be.visible')
        cy.getByData("deletar-aula-2").should('be.visible')

        cy.getByData("titulo-aula-3").should('be.visible')
        cy.getByData("atualizar-aula-3").should('be.visible')
        cy.getByData("deletar-aula-3").should('be.visible')
    })

    it('Testa a páginação', () => {
        cy.visit('http://localhost:3000/modulos/gerenciar')

        cy.getByData("filtrarAno").should('exist')
        cy.getByData("filtrarAno").click()
        cy.get('[data-test="1º Ano"]').should('exist')
        cy.get('[data-test="1º Ano"]').click()

        cy.getByData("filtrarModulo").should('exist')
        cy.getByData("filtrarModulo").click()
        cy.get('[data-test="Frações e Decimais"]').should('exist')
        cy.get('[data-test="Frações e Decimais"]').click()

        cy.getByData("pagina-1").click()

        //verifica que a aula 1 não e mais visível
        cy.getByData("titulo-aula-1").should('not.exist')
        cy.getByData("atualizar-aula-1").should('not.exist')
        cy.getByData("deletar-aula-1").should('not.exist')

        //verifica que a aula 11 é visível
        cy.getByData("titulo-aula-11").should('be.visible')
        cy.getByData("atualizar-aula-11").should('be.visible')
        cy.getByData("deletar-aula-11").should('be.visible')

        cy.getByData("pagina-2").click()

        //verifica que a aula 11 não e mais visível
        cy.getByData("titulo-aula-11").should('not.exist')
        cy.getByData("atualizar-aula-11").should('not.exist')
        cy.getByData("deletar-aula-11").should('not.exist')

        //verifica que a aula 21 é visível
        cy.getByData("titulo-aula-21").should('be.visible')
        cy.getByData("atualizar-aula-21").should('be.visible')
        cy.getByData("deletar-aula-21").should('be.visible')

    })

})
