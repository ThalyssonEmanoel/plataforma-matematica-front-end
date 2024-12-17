describe('Testando os caminhos felizes.', () => {
    it('Testando a renderização da tela', () => {
        cy.visit('http://localhost:3000/login')

        cy.getByData('imagem-m4').should('exist').should('be.visible')

        cy.getByData('form-login').should('exist').should('be.visible')
        cy.getByData('label-matricula').should('exist').should('be.visible')
        cy.getByData('input-matricula').should('exist').should('be.visible')
        cy.getByData('label-senha').should('exist').should('be.visible')
        cy.getByData('input-senha').should('exist').should('be.visible')
        cy.getByData('checkbox').should('exist').should('be.visible')
        cy.getByData('checkbox').click()
        cy.getByData('button-esqueceu').should('exist').should('be.visible')
        cy.getByData('form-submit').should('exist').should('be.visible')
    })
})

describe('Testando os caminhos tristes.', () => {
    it('Não deve permitir realizar login com credenciais inválidas.', () => {

        cy.visit('http://localhost:3000/login')

        cy.getByData('input-matricula').type('12345')
        cy.getByData('input-senha').type('senha-incorreta-123#FD')
        cy.getByData('form-submit').click()
        cy.getByData('credenciais-error').should('exist').and('have.text', 'Matrícula ou senha incorretas!')

    })
})

describe('Testando um usuário válido.', () => {
    it('Não deve permitir realizar login com credenciais inválidas.', () => {
        cy.visit('http://localhost:3000/login')

        cy.getByData('input-matricula').type('12345')
        cy.getByData('input-senha').type('senhatest')
        cy.getByData('form-submit').click()

        cy.url().should('include', '/modulos')

    })
})


