describe('Testando a atualização de um módulo.', () => {

    it('Acessando o módulo e o atualizando. caminho feliz.', () => {
        cy.visit('http://localhost:3000/modulos/gerenciar')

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
        cy.getByData("inputAno").click()
        cy.getByData("inputAno-1").click()

        cy.getByData("buttonAtualizarModulo").click()

        cy.getByData("titulo-modulo").should('exist').and('have.text', 'Módulo de Módulo atualizado')

        // atualiza o módulo novamente com o titulo original
        cy.getByData("buttonAtzModulo").click()
        cy.getByData("inputTitulo").clear().type("Introdução à Aritmética")
        cy.getByData("inputDescricao").clear().type("descrição de um módulo atualizado")
        cy.getByData("inputAno").click()
        cy.getByData("inputAno-1").click()

        cy.getByData("buttonAtualizarModulo").click()

        cy.getByData("titulo-modulo").should('exist').and('have.text', 'Módulo de Introdução à Aritmética')
    })

    it('Acessando o módulo e o atualizando. caminho feliz.', () => {
        cy.visit('http://localhost:3000/modulos/gerenciar')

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
        cy.getByData("inputAno").click()
        cy.getByData("inputAno-1").click()

        cy.getByData("buttonAtualizarModulo").click()

        cy.getByData("titulo-modulo").should('exist').and('have.text', 'Módulo de Módulo atualizado')

        // atualiza o módulo novamente com o titulo original
        cy.getByData("buttonAtzModulo").click()
        cy.getByData("inputTitulo").clear().type("Introdução à Aritmética")
        cy.getByData("inputDescricao").clear().type("descrição de um módulo atualizado")
        cy.getByData("inputAno").click()
        cy.getByData("inputAno-1").click()

        cy.getByData("buttonAtualizarModulo").click()

        cy.getByData("titulo-modulo").should('exist').and('have.text', 'Módulo de Introdução à Aritmética')
    })

})
