describe('Testando os caminhos não felizes.', () => {

    beforeEach('Realizando login com um usuário valido.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('inputMatricula').type('123456')
        cy.getByData('inputSenha').type('senhatest')
        cy.getByData('form-submit').click()


        // Verificando se o usuário acessou a tela de modulos.
        cy.url().should('include', '/modulos')

    })

    it('Acessando um modulo que não contém aulas.', () => {
        cy.visit('http://localhost:3000/aula?modulo_id=6')
        
        cy.getByData('infoModal').should('be.visible')
        cy.getByData('infoModal-paragrafo').should('exist').and('have.text', 'Ainda não há aulas postadas neste módulo. Por favor, volte mais tarde ou explore outros módulos disponíveis.')

        cy.wait(500)
        cy.getByData('infoModal-button').click()
        //valida o redirecionamento
        cy.url().should('include', '/modulos')
    })
})